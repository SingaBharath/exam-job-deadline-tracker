import { useState } from 'react';

function isValidHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function NoticeForm({ initialValues, onSubmit, submitting, submitLabel }) {
  const [form, setForm] = useState({
    title: initialValues?.title || '',
    organisation: initialValues?.organisation || '',
    category: initialValues?.category || 'exam',
    deadline: initialValues?.deadline
      ? new Date(initialValues.deadline).toISOString().slice(0, 10)
      : '',
    officialLink: initialValues?.officialLink || '',
    notes: initialValues?.notes || '',
    status: initialValues?.status || 'saved',
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validate() {
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = 'Title is required';
    if (!form.organisation.trim()) nextErrors.organisation = 'Organisation is required';
    if (!form.deadline) nextErrors.deadline = 'Deadline date is required';
    if (form.officialLink.trim() && !isValidHttpUrl(form.officialLink.trim())) {
      nextErrors.officialLink = 'Enter a valid http:// or https:// URL';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      title: form.title.trim(),
      organisation: form.organisation.trim(),
      officialLink: form.officialLink.trim(),
      notes: form.notes.trim(),
    });
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. GATE 2027 Application"
        />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="organisation">Organisation *</label>
        <input
          id="organisation"
          name="organisation"
          type="text"
          value={form.organisation}
          onChange={handleChange}
          placeholder="e.g. IIT Guwahati"
        />
        {errors.organisation && <span className="field-error">{errors.organisation}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select id="category" name="category" value={form.category} onChange={handleChange}>
            <option value="exam">Exam</option>
            <option value="job">Job</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            <option value="saved">Saved</option>
            <option value="applied">Applied</option>
            <option value="done">Done</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="deadline">Deadline *</label>
        <input
          id="deadline"
          name="deadline"
          type="date"
          value={form.deadline}
          onChange={handleChange}
        />
        {errors.deadline && <span className="field-error">{errors.deadline}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="officialLink">Official Link</label>
        <input
          id="officialLink"
          name="officialLink"
          type="url"
          value={form.officialLink}
          onChange={handleChange}
          placeholder="https://example.com/notice"
        />
        {errors.officialLink && <span className="field-error">{errors.officialLink}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          name="notes"
          rows="4"
          value={form.notes}
          onChange={handleChange}
          placeholder="Syllabus link, fee details, documents needed..."
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}
