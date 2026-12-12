# Content guide: products, photos and enquiries

The website has no CMS and no database. Everything the site shows is a file in this folder, and
the site is rebuilt and published when those files change. This keeps the site free to host, fast,
and unaffected by any outside service going down.

| What | Where |
|---|---|
| Products, models, accessories, categories | `content/catalogue.json` |
| Product photos | `public/images/products/` |
| Manufacturer list and logos | `lib/manufacturers.ts`, `public/images/manufacturers/` |
| Home-page slider products | `lib/featured.ts`, `public/images/featured/` |
| Phone, e-mail, addresses | `lib/site.ts` |

## Updating the catalogue (recommended way)

`content/catalogue.json` is generated from the product spreadsheets, so edit the spreadsheet and
regenerate. Do not edit the JSON by hand unless it is a one-word fix.

1. Edit the product spreadsheet (`HIT_All_Products_Combined_Backend_Upload_Updated (1).xlsx`) and
   the image list (`HIT_Product_Image_List.xlsx`). Put new photos in `HIT_Product_Images/HIT_Product_Images/`.
2. From the website folder run:

   ```
   pip install openpyxl
   python scripts/build_catalogue.py
   ```

   This rewrites `content/catalogue.json` and copies the photos used into `public/images/products/`.
   It stops with a message if two products have the same name.
3. Check it locally with `npm run dev`, then `npm test` and `npm run build`.
4. Commit and push; the host rebuilds the site.

`npm test` fails if a product has no photo, a photo file is missing, or two products would share a
web address, so a broken catalogue is caught before it is published.

### Product ranges and their variants

`lib/grouping.ts` lists the groups, their pages and which products are on each page, in order. Each
page (`/products/<group>/<page>`) shows its products as variants, with photo, technical table,
features and brochure. To move a product, move its name in that file. A new product must be added
there too, or the build stops and names it. A product's old address redirects to its place on its
page.

### Brochures

A PDF brochure is generated for every range and every product when the site is built, from the same
data as the pages. To offer a supplied brochure instead, save it as
`public/brochures/<name>.pdf`, using the file name of the generated one (for example
`vickers-hardness-tester.pdf`). Check that it does not name a manufacturer.

### Good to know

- A product's anchor on its range page comes from its name (`Brinell Hardness Testing Machine` becomes
  `.../brinell-hardness-testers#brinell-hardness-testing-machine`), and a range's address from its
  page name in `lib/grouping.ts`. Renaming either changes the address; add a redirect in `next.config.mjs` if the old one has been shared or indexed.
- Photos: one per product, ideally JPG or PNG on a plain background, at least 800 px wide. The
  current photos are small (about 40 KB each), so larger ones will look sharper.
- Manufacturer names appear only in the home page's manufacturer section (`lib/manufacturers.ts`).
  `lib/unbranded.ts` removes them from catalogue text as it loads; add a rule there if a new sheet row
  names a maker in a new way.

## Enquiries: email and a Google Sheet

Quote requests, calibration requests and contact messages go to `/api/enquiry`, which sends each one to
the channels you configure. Settings are environment variables: in a `.env` file locally, and in the
host's project settings (Vercel: Settings, Environment Variables) when published. See `.env.example`.

### Email (Resend)

1. Create a free account at resend.com and an API key. Put it in `RESEND_API_KEY`.
2. Put the client's address in `LEADS_TO_EMAIL` (comma-separate more than one).
3. To send from the client's own domain, add and verify the domain in Resend, then set
   `LEADS_FROM_EMAIL`. Until then the default sender only delivers to the Resend account's own
   address, which is enough to test.

Each enquiry arrives as a plain-text email with the visitor's address as Reply-To, so the client can
just press Reply.

### Google Sheet

1. Create a Google Sheet, for example "Website enquiries", signed in as the client (so they own it).
2. In the sheet choose Extensions, Apps Script. Replace the code with the script below. Change
   `SECRET` to a long random string.
3. Choose Deploy, New deployment, type Web app. Execute as: Me. Who has access: Anyone.
   Authorise when asked, then copy the Web app URL.
4. Set `GOOGLE_SHEET_WEBHOOK_URL` to that URL and `GOOGLE_SHEET_SECRET` to the same secret.

```js
const SECRET = "paste-the-same-long-random-string-here";

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.secret !== SECRET) return out({ ok: false, error: "forbidden" });
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Received (IST)", "Reference", "Type", "Name", "Company", "Phone", "Email", "Product", "Details"]);
      sheet.setFrozenRows(1);
    }
    // A leading apostrophe stops Sheets from treating visitor text as a formula.
    const safe = (v) => (/^[=+\-@]/.test(String(v || "")) ? "'" + v : v || "");
    sheet.appendRow([d.receivedAt, d.reference, d.type, safe(d.name), safe(d.company), safe(d.phone), safe(d.email), safe(d.product), safe(d.message)]);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
```

If you change the script later, use Deploy, Manage deployments, edit, New version, or the old
version keeps running.

### Testing

Run `npm run dev`, send a quote request from the site, and check the inbox and the sheet. With no
channel configured, development prints the enquiry in the terminal instead. In production an
unconfigured site refuses enquiries on purpose (the visitor sees "call or WhatsApp us") so a missing
setting is noticed rather than silently losing leads.

## Old CMS

The `horizon-india-technologies/` folder (Payload CMS on Supabase) is no longer used by the website.
It can be archived once you are happy with the new setup; its `scripts/catalog/` files are the
origin of `content/catalogue.json`.

## 3D models on the home page

The home-page hero shows six machines on a stage. Each can be a photo (the default) or a 3D model that visitors turn with a finger or mouse.

To switch a machine to 3D, save its model in `public/models/` with the machine's id as the name:

| Machine | File name |
| --- | --- |
| Universal testing machine | `utm.glb` |
| Rockwell hardness tester | `rockwell.glb` |
| KING portable hardness tester | `king.glb` |
| Metallurgical microscope | `microscope.glb` |
| Profile projector | `projector.glb` |
| Vickers hardness tester | `vickers.glb` |

Then rebuild the site. A machine with no file keeps showing its photo, so you can add models one at a time.

Model requirements: `.glb` format, under about 5 MB each (the site loads fast on phones), the machine centred and standing on the ground, with its real colours and materials. Manufacturers' CAD files (STEP) can be converted to GLB in Blender; ask the manufacturer or a 3D artist.

To change which machines appear or their order, edit `SHOWROOM_IDS` in `lib/showroom.ts`. Update `SHOWROOM_PHOTOS` in the same file to point to product or showroom photos. Set `photoOnWhite` for a photo with a white background.
