/**
 * PDF brochures generated from the catalogue, so they never drift from the website.
 * A supplied brochure saved as public/brochures/<same name>.pdf is served instead.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFImage, type PDFPage } from "pdf-lib";
import type { Product } from "@/types";
import { CONTACT, OFFICES, SITE_NAME } from "@/lib/site";
import { allAccessories, allFeatures, mergeCells, specTable } from "@/lib/specTable";

const PAGE: [number, number] = [595.28, 841.89]; // A4
const MARGIN = 40;
const WIDTH = PAGE[0] - MARGIN * 2;
const BOTTOM = 62;

const BLUE = rgb(0.1, 0.4, 0.7); // Horizon blue in app/globals.css
const TEXT = rgb(0.15, 0.15, 0.15);
const GREY = rgb(0.36, 0.36, 0.36);
const LINE = rgb(0.82, 0.84, 0.87);
const SHADE = rgb(0.95, 0.96, 0.98);

/** The built-in PDF fonts cover Western characters only. */
const REPLACEMENTS: [RegExp, string][] = [
  [/≥/g, ">="],
  [/≤/g, "<="],
  [/→/g, "->"],
  [/[″“”]/g, '"'],
  [/[′‘’]/g, "'"],
  [/Ω/g, "ohm"],
  [/[‐‑‒−]/g, "-"],
  [/[ -​ ]/g, " "],
];

class Writer {
  private page!: PDFPage;
  y = 0;
  private charset: Set<number>;

  constructor(
    private doc: PDFDocument,
    readonly regular: PDFFont,
    readonly bold: PDFFont,
  ) {
    this.charset = new Set(regular.getCharacterSet());
  }

  clean(text: string): string {
    let out = text.replace(/\s+/g, " ");
    for (const [from, to] of REPLACEMENTS) out = out.replace(from, to);
    return Array.from(out)
      .filter((c) => this.charset.has(c.codePointAt(0)!))
      .join("");
  }

  newPage() {
    this.page = this.doc.addPage(PAGE);
    const top = PAGE[1];
    this.page.drawRectangle({ x: 0, y: top - 56, width: PAGE[0], height: 56, color: BLUE });
    this.page.drawText(SITE_NAME, { x: MARGIN, y: top - 35, size: 16, font: this.bold, color: rgb(1, 1, 1) });
    const contact = `${CONTACT.phoneDisplay}  |  ${CONTACT.email}`;
    this.page.drawText(contact, {
      x: PAGE[0] - MARGIN - this.regular.widthOfTextAtSize(contact, 8.5),
      y: top - 33,
      size: 8.5,
      font: this.regular,
      color: rgb(1, 1, 1),
    });
    this.y = top - 82;
  }

  /** Starts a new page when `height` does not fit. */
  room(height: number): boolean {
    if (this.y - height >= BOTTOM) return false;
    this.newPage();
    return true;
  }

  wrap(text: string, font: PDFFont, size: number, width: number): string[] {
    const lines: string[] = [];
    let line = "";
    for (let word of this.clean(text).split(" ")) {
      // A word wider than the column is broken where it stops fitting.
      while (font.widthOfTextAtSize(word, size) > width && word.length > 1) {
        let n = word.length - 1;
        while (n > 1 && font.widthOfTextAtSize(word.slice(0, n), size) > width) n -= 1;
        if (line) lines.push(line);
        lines.push(word.slice(0, n));
        line = "";
        word = word.slice(n);
      }
      const next = line ? `${line} ${word}` : word;
      if (line && font.widthOfTextAtSize(next, size) > width) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    if (line) lines.push(line);
    return lines;
  }

  text(value: string, { size = 9.5, font = this.regular, color = TEXT, x = MARGIN, width = WIDTH, gap = 4 } = {}) {
    for (const line of this.wrap(value, font, size, width)) {
      this.room(size + 4);
      this.page.drawText(line, { x, y: this.y - size, size, font, color });
      this.y -= size * 1.35;
    }
    this.y -= gap;
  }

  heading(value: string) {
    this.room(60);
    this.y -= 6;
    this.text(value, { size: 11.5, font: this.bold, color: BLUE, gap: 3 });
  }

  bullets(items: string[]) {
    for (const item of items) {
      this.room(16);
      this.page.drawText("•", { x: MARGIN + 2, y: this.y - 9.5, size: 9.5, font: this.bold, color: BLUE });
      this.text(item, { x: MARGIN + 14, width: WIDTH - 14, gap: 1 });
    }
    this.y -= 4;
  }

  image(img: PDFImage, maxWidth: number, maxHeight: number) {
    const scale = Math.min(maxWidth / img.width, maxHeight / img.height, 1.5);
    const w = img.width * scale;
    const h = img.height * scale;
    this.room(h + 8);
    this.page.drawImage(img, { x: MARGIN + (WIDTH - w) / 2, y: this.y - h, width: w, height: h });
    this.y -= h + 10;
  }

  table(columns: string[], rows: { label: string; values: string[] }[]) {
    const size = columns.length > 3 ? 7.5 : 8.5;
    const labelWidth = columns.length > 3 ? 100 : 150;
    const cell = (WIDTH - labelWidth) / columns.length;
    const pad = 4;

    const drawRow = (label: string, cells: { value: string; span: number }[], header: boolean, onBreak?: () => void) => {
      const labelLines = this.wrap(label, this.bold, size, labelWidth - pad * 2);
      const font = header ? this.bold : this.regular;
      const cellLines = cells.map((c) => this.wrap(c.value, font, size, cell * c.span - pad * 2));
      const height = Math.max(labelLines.length, ...cellLines.map((l) => l.length), 1) * size * 1.3 + pad * 2;
      if (this.room(height)) onBreak?.();

      const top = this.y;
      let x = MARGIN;
      const box = (width: number, lines: string[], f: PDFFont, fill: boolean) => {
        this.page.drawRectangle({ x, y: top - height, width, height, borderColor: LINE, borderWidth: 0.7, color: fill ? SHADE : rgb(1, 1, 1) });
        lines.forEach((line, i) => this.page.drawText(line, { x: x + pad, y: top - pad - size - i * size * 1.3, size, font: f, color: TEXT }));
        x += width;
      };
      box(labelWidth, labelLines, this.bold, true);
      cells.forEach((c, i) => box(cell * c.span, cellLines[i], font, header));
      this.y -= height;
    };

    const header =
      columns.length > 1
        ? () => drawRow("Model", columns.map((value) => ({ value, span: 1 })), true)
        : undefined;
    header?.();
    for (const row of rows) drawRow(row.label, mergeCells(row.values), false, header);
    this.y -= 8;
  }

  footers() {
    const offices = this.clean(`Offices: ${OFFICES.map((o) => `${o.locality} ${o.postalCode}`).join(" | ")}, Tamil Nadu`);
    const pages = this.doc.getPages();
    pages.forEach((page, i) => {
      page.drawLine({ start: { x: MARGIN, y: 44 }, end: { x: PAGE[0] - MARGIN, y: 44 }, thickness: 0.7, color: LINE });
      page.drawText(offices, { x: MARGIN, y: 30, size: 7.5, font: this.regular, color: GREY });
      page.drawText("Specifications are confirmed with the quotation.", { x: MARGIN, y: 19, size: 7.5, font: this.regular, color: GREY });
      const n = `Page ${i + 1} of ${pages.length}`;
      page.drawText(n, { x: PAGE[0] - MARGIN - this.regular.widthOfTextAtSize(n, 7.5), y: 30, size: 7.5, font: this.regular, color: GREY });
    });
  }
}

/** The product photo, when it is a format PDF can hold. */
async function loadImage(doc: PDFDocument, src: string): Promise<PDFImage | null> {
  if (!src.startsWith("/")) return null;
  const bytes = await readFile(path.join(process.cwd(), "public", src)).catch(() => null);
  if (!bytes) return null;
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return doc.embedJpg(bytes);
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return doc.embedPng(bytes);
  return null;
}

export async function buildBrochure(title: string, products: Product[]): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(`${title} | ${SITE_NAME}`);
  doc.setAuthor(SITE_NAME);
  const w = new Writer(doc, await doc.embedFont(StandardFonts.Helvetica), await doc.embedFont(StandardFonts.HelveticaBold));

  for (let i = 0; i < products.length; i += 1) {
    const p = products[i];
    w.newPage();
    if (i === 0 && products.length > 1) {
      w.text(title, { size: 20, font: w.bold, color: BLUE, gap: 2 });
      w.text(`In this range: ${products.map((x) => x.name).join("; ")}.`, { color: GREY, gap: 12 });
    }
    w.text(p.name, { size: 15, font: w.bold, color: BLUE, gap: 2 });
    const models = p.isAccessory ? [] : p.variants.map((v) => v.modelName);
    const sub = models.length > 0 ? `Model: ${models.join(", ")}` : p.model ? `Model: ${p.model}` : "";
    if (sub) w.text(sub, { color: GREY, gap: 8 });

    const img = await loadImage(doc, p.image);
    if (img) w.image(img, 240, 170);
    if (p.shortDescription) w.text(p.shortDescription, { font: w.bold });
    if (p.description && p.description !== p.shortDescription) w.text(p.description);

    const features = allFeatures(p);
    if (features.length > 0) {
      w.heading("Features");
      w.bullets(features);
    }

    const table = specTable(p);
    if (table.rows.length > 0) {
      w.heading(p.isAccessory ? "Items" : "Technical specifications");
      w.table(table.columns, table.rows);
      if (table.unconfirmed.length > 0) w.text(`Confirmed with the quotation: ${table.unconfirmed.join(", ")}.`, { size: 8.5, color: GREY });
    }

    if (p.applications.length > 0) {
      w.heading("Applications");
      w.text(p.applications.join(", "));
    }

    const accessories = allAccessories(p);
    for (const [category, label] of [["standard", "Standard accessories"], ["optional", "Optional accessories"]] as const) {
      const names = Array.from(new Set(accessories.filter((a) => a.category === category).map((a) => a.name)));
      if (names.length === 0) continue;
      w.heading(label);
      w.bullets(names);
    }
  }

  w.footers();
  return doc.save();
}
