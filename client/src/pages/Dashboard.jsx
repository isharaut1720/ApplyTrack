import React from 'react';
import { useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import StatCard from '../components/StatCard';

export default function Dashboard({ applications }) {
  const stats = useMemo(() => {
    const count = status => applications.filter(item => item.status === status).length;
    return {
      total: applications.length,
      interviews: count('Interview'),
      selected: count('Selected'),
      waiting: count('Applied') + count('On Hold'),
    };
  }, [applications]);

  const chartData = ['Applied', 'Interview', 'Selected', 'Rejected', 'On Hold'].map(status => ({
    status,
    total: applications.filter(item => item.status === status).length,
  }));

  return (
    <section className="dashboard-section">
      <div className="section-heading"><div><p className="eyebrow">YOUR OVERVIEW</p><h2>Application dashboard</h2><p className="muted">A clear picture of your job search, all in one place.</p></div></div>
      <div className="stats-grid">
        <StatCard label="Total applications" value={stats.total} detail="Across all companies" tone="blue" />
        <StatCard label="Interviews" value={stats.interviews} detail="Opportunities in progress" tone="purple" />
        <StatCard label="Selected" value={stats.selected} detail="Offers received" tone="green" />
        <StatCard label="Awaiting response" value={stats.waiting} detail="Applied or on hold" tone="orange" />
      </div>
      <div className="chart-card">
        <div><h3>Application progress</h3><p className="muted">Your applications by current status</p></div>
        <div className="chart-area">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 12, right: 12, left: -18, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5" />
              <XAxis dataKey="status" axisLine={false} tickLine={false} tick={{ fill: '#778197', fontSize: 12 }} />
              <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: '#778197', fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="total" name="Applications" fill="#5865d9" radius={[7, 7, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
