'use client';

import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

interface DataPoint {
  name: string;
  value: number;
  color: string;
}

interface Props {
  data: DataPoint[];
}

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  const total = 277;
  return (
    <div style={{
      background: 'var(--pn-surface)',
      border: '1px solid var(--pn-border)',
      borderRadius: 'var(--pn-radius)',
      padding: '10px 14px',
      boxShadow: 'var(--pn-shadow-md)',
      fontSize: 12,
    }}>
      <div style={{ fontWeight: 700, marginBottom: 4, color: d.payload.color }}>{d.name}</div>
      <div style={{ color: 'var(--pn-text-secondary)' }}>{d.value} employees</div>
      <div style={{ fontWeight: 700, color: 'var(--pn-text-primary)', marginTop: 2 }}>
        {((d.value / total) * 100).toFixed(1)}%
      </div>
    </div>
  );
}

export default function RatingDistributionChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={75}
          paddingAngle={2}
          dataKey="value"
          strokeWidth={0}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-rating-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  );
}