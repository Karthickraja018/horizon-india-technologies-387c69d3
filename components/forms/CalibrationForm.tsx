"use client";

import { useState, type FormEvent } from "react";
import { useEnquiry } from "@/hooks/use-enquiry";
import { FormAlert, Honeypot, PrivacyNote, SelectField, TextAreaField, TextField } from "@/components/forms/fields";
import EnquirySuccess from "@/components/forms/EnquirySuccess";

const emptyEquipment = { equipment: "", make: "", serialNumber: "", quantity: "1", location: "", preferredDate: "" };
const emptyContact = { name: "", company: "", phone: "", email: "" };

export default function CalibrationForm({ equipmentTypes }: { equipmentTypes: string[] }) {
  const [equipment, setEquipment] = useState(emptyEquipment);
  const [onSite, setOnSite] = useState(true);
  const [notes, setNotes] = useState("");
  const [contact, setContact] = useState(emptyContact);
  const [website, setWebsite] = useState("");
  const { status, failure, errors, message, reference, submit, reset } = useEnquiry();

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await submit({ type: "calibration", ...contact, message: notes, calibration: { ...equipment, onSite }, website });
  };

  if (status === "success") {
    return (
      <EnquirySuccess
        title="Calibration request received"
        reference={reference}
        whatsappText={`Hi, I sent a calibration request for ${equipment.equipment}${equipment.make ? ` (${equipment.make})` : ""} at ${equipment.location}.`}
        onReset={() => {
          setEquipment(emptyEquipment);
          setNotes("");
          reset();
        }}
        resetLabel="Request another calibration"
      />
    );
  }

  const setEq = (k: keyof typeof emptyEquipment) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setEquipment((s) => ({ ...s, [k]: e.target.value }));
  const setC = (k: keyof typeof emptyContact) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setContact((s) => ({ ...s, [k]: e.target.value }));
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form onSubmit={onSubmit} noValidate className="relative flex flex-col gap-8">
      <Honeypot value={website} onChange={setWebsite} />

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-4 font-heading text-lg font-bold text-primary">Equipment</legend>
        <SelectField
          label="Equipment type"
          required
          value={equipment.equipment}
          onChange={setEq("equipment")}
          error={errors["calibration.equipment"]}
        >
          <option value="">Select equipment</option>
          {equipmentTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
          <option value="Other (see notes)">Other (describe in notes)</option>
        </SelectField>
        <TextField label="Make and model" value={equipment.make} onChange={setEq("make")} placeholder="e.g. FMI TKB-3000" />
        <TextField label="Serial number" value={equipment.serialNumber} onChange={setEq("serialNumber")} />
        <TextField
          label="Number of instruments"
          inputMode="numeric"
          value={equipment.quantity}
          onChange={(e) => setEquipment((s) => ({ ...s, quantity: e.target.value.replace(/[^\d]/g, "") }))}
        />
        <TextField
          label="Equipment location"
          required
          value={equipment.location}
          onChange={setEq("location")}
          error={errors["calibration.location"]}
          placeholder="City or plant address"
          autoComplete="address-level2"
        />
        <TextField label="Preferred date" type="date" min={today} value={equipment.preferredDate} onChange={setEq("preferredDate")} />
        <label className="sm:col-span-2 flex items-center gap-3 text-sm text-foreground">
          <input type="checkbox" checked={onSite} onChange={(e) => setOnSite(e.target.checked)} className="h-4 w-4 accent-[hsl(var(--primary))]" />
          Calibrate at our site (the equipment cannot be moved)
        </label>
        <TextAreaField
          wrapperClassName="sm:col-span-2"
          label="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="Scales or ranges to cover, certificate due date, audit requirements..."
        />
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2 border-t border-border pt-6">
        <legend className="mb-4 font-heading text-lg font-bold text-primary">Your details</legend>
        <TextField label="Name" required autoComplete="name" value={contact.name} onChange={setC("name")} error={errors.name} />
        <TextField label="Company / institution" autoComplete="organization" value={contact.company} onChange={setC("company")} />
        <TextField label="Phone" required type="tel" autoComplete="tel" value={contact.phone} onChange={setC("phone")} error={errors.phone} />
        <TextField label="E-mail" required type="email" autoComplete="email" value={contact.email} onChange={setC("email")} error={errors.email} />
      </fieldset>

      <FormAlert
        message={status === "error" ? message : ""}
        failure={failure}
        whatsappText={`Calibration request
Equipment: ${equipment.equipment} x ${equipment.quantity}
Make / model: ${equipment.make}
Serial no.: ${equipment.serialNumber}
Location: ${equipment.location}
Preferred date: ${equipment.preferredDate}
Name: ${contact.name}
Company: ${contact.company}
Phone: ${contact.phone}
E-mail: ${contact.email}

${notes}`}
      />

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">We confirm scope, method and schedule with you before any work starts.</p>
        <button type="submit" disabled={status === "submitting"} className="btn-primary h-12 px-8 text-[15px] disabled:opacity-60">
          {status === "submitting" ? "Sending..." : "Request calibration"}
        </button>
      </div>
      <PrivacyNote />
    </form>
  );
}
