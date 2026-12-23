import { useState } from "react";
import { CATEGORIES, LEVELS, EMPTY_SUBJECT_FORM } from "../../constants/index.js";
import { validateSubjectForm } from "../../utils/index.js";
import { FormField, inputStyle, Button, Toggle } from "../UI/index.js";

export function SubjectForm({ initial = EMPTY_SUBJECT_FORM, onSubmit, onCancel, submitLabel = "Save" }) {
  const [form,   setForm]   = useState({ ...initial });
  const [errors, setErrors] = useState({});

  const set = (key, value) => {
    setForm((p) => ({ ...p, [key]: value }));
    setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const handleSubmit = () => {
    const errs = validateSubjectForm(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
      {/* Row 1 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <FormField label="Subject Name" required error={errors.name}>
          <input style={inputStyle(!!errors.name)} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Quantum Physics" />
        </FormField>
        <FormField label="Subject Code" required error={errors.code}>
          <input style={inputStyle(!!errors.code)} value={form.code} onChange={(e) => set("code", e.target.value.toUpperCase())} placeholder="e.g. PHY401" />
        </FormField>
      </div>

      {/* Row 2 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <FormField label="Category" error={errors.category}>
          <select style={inputStyle()} value={form.category} onChange={(e) => set("category", e.target.value)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </FormField>
        <FormField label="Level" error={errors.level}>
          <select style={inputStyle()} value={form.level} onChange={(e) => set("level", e.target.value)}>
            {LEVELS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </FormField>
      </div>

      {/* Row 3 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <FormField label="Instructor" required error={errors.instructor}>
          <input style={inputStyle(!!errors.instructor)} value={form.instructor} onChange={(e) => set("instructor", e.target.value)} placeholder="Dr. Jane Doe" />
        </FormField>
        <FormField label="Credits (1–10)" required error={errors.credits}>
          <input type="number" min={1} max={10} style={inputStyle(!!errors.credits)} value={form.credits} onChange={(e) => set("credits", Number(e.target.value))} />
        </FormField>
      </div>

      {/* Description */}
      <FormField label="Description" error={errors.description}>
        <textarea style={{ ...inputStyle(), resize: "vertical", minHeight: "85px" }} value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Brief description of the subject…" />
      </FormField>

      {/* Toggle */}
      <Toggle checked={form.active} onChange={() => set("active", !form.active)} label="Mark as Active Subject" />

      {/* Actions */}
      <div style={{ display: "flex", gap: "0.75rem", paddingTop: "0.25rem" }}>
        <Button variant="secondary" onClick={onCancel} fullWidth>Cancel</Button>
        <Button variant="primary"   onClick={handleSubmit} fullWidth style={{ flex: 2 }}>{submitLabel}</Button>
      </div>
    </div>
  );
}
