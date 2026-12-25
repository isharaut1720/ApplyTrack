import React from 'react';
import { useEffect, useState } from 'react';

const emptyForm = {
  company: '', role: '', location: '', jobType: 'Full-time',
  status: 'Applied', appliedDate: new Date().toISOString().slice(0, 10),
  interviewDate: '', jobLink: '', notes: '',
};

export default function ApplicationForm({ initialValue, onSave, onCancel, saving }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(initialValue ? {
      ...emptyForm,
      ...initialValue,
      appliedDate: initialValue.appliedDate?.slice(0, 10) || emptyForm.appliedDate,
      interviewDate: initialValue.interviewDate?.slice(0, 10) || '',
    } : emptyForm);
  }, [initialValue]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSave(form);
  }

  return (
    <form className="application-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Company name *
          <input name="company" value={form.company} onChange={updateField} required maxLength="80" placeholder="e.g. Frigga Cloud" />
        </label>
        <label>Job title *
          <input name="role" value={form.role} onChange={updateField} required maxLength="80" placeholder="e.g. Software Developer Intern" />
        </label>
        <label>Location
          <input name="location" value={form.location} onChange={updateField} maxLength="100" placeholder="e.g. Kolkata / Remote" />
        </label>
        <label>Job type
          <select name="jobType" value={form.jobType} onChange={updateField}>
            {['Full-time', 'Internship', 'Part-time', 'Contract'].map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>Application status
          <select name="status" value={form.status} onChange={updateField}>
            {['Applied', 'Interview', 'Selected', 'Rejected', 'On Hold'].map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>Applied date
          <input type="date" name="appliedDate" value={form.appliedDate} onChange={updateField} required />
        </label>
        <label>Interview date
          <input type="date" name="interviewDate" value={form.interviewDate} onChange={updateField} />
        </label>
        <label>Job posting link
          <input type="url" name="jobLink" value={form.jobLink} onChange={updateField} placeholder="https://..." />
        </label>
      </div>
      <label>Notes
        <textarea name="notes" value={form.notes} onChange={updateField} rows="3" maxLength="1000" placeholder="Recruiter details, next steps, or reminders..." />
      </label>
      <div className="form-actions">
        <button className="button button-primary" disabled={saving}>{saving ? 'Saving…' : 'Save application'}</button>
        <button type="button" className="button button-quiet" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
