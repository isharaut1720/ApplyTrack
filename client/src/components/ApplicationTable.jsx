import React from 'react';
function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export default function ApplicationTable({ applications, onEdit, onDelete }) {
  if (!applications.length) {
    return <div className="empty-state"><div className="empty-icon">▤</div><h3>No applications found</h3><p>Add your first application or change the filters.</p></div>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Company / role</th><th>Applied on</th><th>Status</th><th>Interview</th><th>Actions</th></tr></thead>
        <tbody>
          {applications.map(item => (
            <tr key={item._id}>
              <td><div className="company-cell"><span className="company-avatar">{item.company.slice(0, 1).toUpperCase()}</span><span><strong>{item.company}</strong><small>{item.role}{item.location ? ` · ${item.location}` : ''}</small></span></div></td>
              <td>{formatDate(item.appliedDate)}</td>
              <td><span className={`status-badge status-${item.status.toLowerCase().replace(' ', '-')}`}>{item.status}</span></td>
              <td>{formatDate(item.interviewDate)}</td>
              <td><div className="row-actions"><button onClick={() => onEdit(item)} aria-label={`Edit ${item.company}`}>Edit</button><button className="delete-action" onClick={() => onDelete(item)} aria-label={`Delete ${item.company}`}>Delete</button></div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
