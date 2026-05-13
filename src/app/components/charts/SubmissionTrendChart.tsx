'use client';

import React from 'react';
import { Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, ComposedChart,  } from 'recharts';

interface DataPoint {
  week: string;
  submitted: number;
  total: number;
  rate: number;
}

interface Props {
  data: DataPoint[];
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--pn-surface)',
      border: '1px solid var(--pn-border)',
      borderRadius: 'var(--pn-radius)',
      padding: '10px 14px',
      boxShadow: 'var(--pn-shadow-md)',
      fontSize: 12,
    }}>
      <div style={{ fontWeight: 700, color: 'var(--pn-text-primary)', marginBottom: 6 }}>{label}</div>
      {payload.map((p: any) => (
        <div key={`tp-${p.dataKey}`} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
          <div style={{ width: 8, height: 8, borderRadius: 2, background: p.color }} />
          <span style={{ color: 'var(--pn-text-secondary)' }}>{p.name}:</span>
          <span style={{ fontWeight: 700, color: 'var(--pn-text-primary)', fontVariantNumeric: 'tabular-nums' }}>
            {p.dataKey === 'rate' ? `${p.value}%` : p.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function SubmissionTrendChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <ComposedChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="grad-submitted" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--pn-primary)" stopOpacity={0.15} />
            <stop offset="95%" stopColor="var(--pn-primary)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--pn-border)" vertical={false} />
        <XAxis dataKey="week" tick={{ fontSize: 11, fill: 'var(--pn-text-muted)' }} axisLine={false} tickLine={false} />
        <YAxis yAxisId="left" tick={{ fontSize: 11, fill: 'var(--pn-text-muted)' }} axisLine={false} tickLine={false} />
        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: 'var(--pn-text-muted)' }} axisLine={false} tickLine={false} unit="%" />
        <Tooltip content={<CustomTooltip />} />
        <Area
          yAxisId="left"
          type="monotone"
          dataKey="submitted"
          name="Submissions"
          stroke="var(--pn-primary)"
          strokeWidth={2.5}
          fill="url(#grad-submitted)"
          dot={{ fill: 'var(--pn-primary)', r: 4, strokeWidth: 0 }}
          activeDot={{ r: 6, strokeWidth: 0 }}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="rate"
          name="Rate"
          stroke="var(--pn-success)"
          strokeWidth={2}
          dot={false}
          strokeDasharray="4 3"
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}