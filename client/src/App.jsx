import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import ApplicationForm from './components/ApplicationForm';
import ApplicationTable from './components/ApplicationTable';
import Dashboard from './pages/Dashboard';
import { createApplication, deleteApplication, getApplications, updateApplication } from './services/applicationService';

export default function App() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function loadApplications() {
    setLoading(true);
    setError('');
    try {
      const data = await getApplications();
      setApplications(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not connect to the server. Check that the backend is running.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadApplications(); }, []);

  const visibleApplications = useMemo(() => {
    const term = search.trim().toLowerCase();
    return applications.filter(item => {
      const matchesStatus = status === 'All' || item.status === status;
      const matchesSearch = !term || `${item.company} ${item.role} ${item.location}`.toLowerCase().includes(term);
      return matchesStatus && matchesSearch;
    });
  }, [applications, search, status]);

  function startAdd() { setEditing(null); setShowForm(true); }
  function startEdit(item) { setEditing(item); setShowForm(true); }
  function closeForm() { setShowForm(false); setEditing(null); }

  async function saveApplication(form) {
    setSaving(true);
    setError('');
    try {
      if (editing) {
        const updated = await updateApplication(editing._id, form);
        setApplications(current => current.map(item => item._id === updated._id ? updated : item));
      } else {
        const created = await createApplication(form);
        setApplications(current => [created, ...current]);
      }
      closeForm();
    } catch (err) {
      setError(err.response?.data?.message || 'The application could not be saved. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  async function removeApplication(item) {
    if (!window.confirm(`Delete the application for ${item.company}?`)) return;
    try {
      await deleteApplication(item._id);
      setApplications(current => current.filter(entry => entry._id !== item._id));
    } catch (err) {
      setError(err.response?.data?.message || 'The application could not be deleted.');
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="ApplyTrack home"><span className="brand-mark">A</span><span>apply<span className="brand-light">track</span></span></a>
        <div className="topbar-right"><span className="topbar-caption">YOUR CAREER, ORGANISED</span><span className="profile-dot">I</span></div>
      </header>

      <main className="main-content">
        <section className="welcome-row">
          <div><p className="eyebrow">JOB SEARCH WORKSPACE</p><h1>Keep your next move <span>on track.</span></h1><p className="welcome-copy">One simple place to organise applications, follow-ups and interviews.</p></div>
          <button className="button button-primary add-button" onClick={startAdd}>＋ Add application</button>
        </section>

        {error && <div className="alert" role="alert">{error}<button onClick={() => setError('')} aria-label="Dismiss error">×</button></div>}
        <Dashboard applications={applications} />

        <section className="applications-section">
          <div className="section-heading list-heading"><div><p className="eyebrow">YOUR JOB SEARCH</p><h2>Recent applications</h2></div><span className="result-count">{visibleApplications.length} shown</span></div>
          <div className="filter-bar">
            <div className="search-box"><span>⌕</span><input aria-label="Search applications" placeholder="Search company, role or location..." value={search} onChange={event => setSearch(event.target.value)} /></div>
            <select aria-label="Filter by status" value={status} onChange={event => setStatus(event.target.value)}>
              {['All', 'Applied', 'Interview', 'Selected', 'Rejected', 'On Hold'].map(item => <option key={item} value={item}>{item === 'All' ? 'All statuses' : item}</option>)}
            </select>
          </div>
          {loading ? <div className="loading-state">Loading your applications…</div> : <ApplicationTable applications={visibleApplications} onEdit={startEdit} onDelete={removeApplication} />}
        </section>
        <footer>ApplyTrack <span>·</span> A simple workspace for your next opportunity.</footer>
      </main>

      {showForm && <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) closeForm(); }}>
        <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
          <div className="modal-heading"><div><p className="eyebrow">{editing ? 'UPDATE DETAILS' : 'NEW OPPORTUNITY'}</p><h2 id="form-title">{editing ? 'Edit application' : 'Add an application'}</h2></div><button className="close-button" onClick={closeForm} aria-label="Close">×</button></div>
          <ApplicationForm initialValue={editing} onSave={saveApplication} onCancel={closeForm} saving={saving} />
        </section>
      </div>}
    </div>
  );
}
