'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface DataPoint {
  dept: string;
  pct: number;
  submitted: number;
  total: number;
}

interface Props {
  data: DataPoint[];
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload as DataPoint;
  return (
    <div style={{
      background: 'var(--pn-surface)',
      border: '1px solid var(--pn-border)',
      borderRadius: 'var(--pn-radius)',
      padding: '10px 14px',
      boxShadow: 'var(--pn-shadow-md)',
      fontSize: 12,
    }}>
      <div style={{ fontWeight: 700, marginBottom: 4 }}>{label}</div>
      <div style={{ color: 'var(--pn-text-secondary)' }}>{d.submitted} / {d.total} submitted</div>
      <div style={{ fontWeight: 700, color: d.pct >= 80 ? 'var(--pn-success)' : d.pct >= 60 ? 'var(--pn-warning)' : 'var(--pn-danger)', marginTop: 2 }}>
        {d.pct}% complete
      </div>
    </div>
  );
}

function getBarColor(pct: number) {
  if (pct >= 85) return 'var(--pn-success)';
  if (pct >= 70) return 'var(--pn-primary)';
  if (pct >= 55) return 'var(--pn-warning)';
  return 'var(--pn-danger)';
}

export default function DeptCompletionChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 40, left: 0, bottom: 0 }} barSize={14}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--pn-border)" horizontal={false} />
        <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: 'var(--pn-text-muted)' }} axisLine={false} tickLine={false} unit="%" />
        <YAxis type="category" dataKey="dept" tick={{ fontSize: 11, fill: 'var(--pn-text-secondary)' }} axisLine={false} tickLine={false} width={90} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(37,99,235,0.04)' }} />
        <Bar dataKey="pct" name="Completion %" radius={[0, 4, 4, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-dept-${index}`} fill={getBarColor(entry.pct)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}