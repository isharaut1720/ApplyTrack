import React from 'react';
export default function StatCard({ label, value, detail, tone = 'blue' }) {
  return (
    <article className={`stat-card stat-${tone}`}>
      <p className="stat-label">{label}</p>
      <strong>{value}</strong>
      <span>{detail}</span>
    </article>
  );
}
