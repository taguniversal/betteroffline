import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// Data sourced directly from Broadcom Custom XPU Capacity Deployment Framework (GWs)
const powerGridData = [
  { year: 'FY23', google: 0.45, anthropic: 0.0, meta: 0.02, openai: 0.0, other: 0.145 },
  { year: 'FY24', google: 0.65, anthropic: 0.0, meta: 0.05, openai: 0.0, other: 0.074 },
  { year: 'FY25', google: 0.80, anthropic: 0.0, meta: 0.08, openai: 0.0, other: 0.082 },
  { year: 'FY26E', google: 2.09, anthropic: 1.10, meta: 0.10, openai: 0.0, other: 0.150 },
  { year: 'FY27E', google: 2.31, anthropic: 2.50, meta: 1.00, openai: 1.35, other: 0.425 },
  { year: 'FY28E', google: 2.75, anthropic: 2.50, meta: 2.15, openai: 3.50, other: 0.500 },
  { year: 'FY29E', google: 2.50, anthropic: 3.00, meta: 2.50, openai: 5.20, other: 0.550 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const totalGW = payload.reduce((acc: number, entry: any) => acc + (entry.value || 0), 0);
    return (
      <div style={{
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        border: '1px solid #374151',
        borderRadius: '8px',
        padding: '12px',
        color: '#f3f4f6',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
        fontSize: '0.82rem'
      }}>
        <p style={{ margin: '0 0 6px 0', fontWeight: 'bold', color: '#60a5fa' }}>{label} Capacity Breakdown</p>
        {payload.map((entry: any, index: number) => (
          <div key={`item-${index}`} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', margin: '4px 0' }}>
            <span style={{ color: entry.color }}>{entry.name}:</span>
            <span style={{ fontWeight: '600' }}>{entry.value.toFixed(2)} GW</span>
          </div>
        ))}
        <div style={{ borderTop: '1px solid #374151', marginTop: '6px', paddingTop: '6px', display: 'flex', justifyContent: 'space-between' }}>
          <strong style={{ color: '#e5e7eb' }}>Total Deployed:</strong>
          <strong style={{ color: '#38bdf8' }}>{totalGW.toFixed(2)} GW</strong>
        </div>
      </div>
    );
  }
  return null;
};

export default function PowerGridAllocationChart(): React.ReactElement {
  return (
    <div style={{
      width: '100%',
      backgroundColor: '#0b0f19',
      border: '1px solid #1f2937',
      borderRadius: '12px',
      padding: '20px',
      marginTop: '24px',
      boxSizing: 'border-box'
    }}>
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ margin: '0 0 4px 0', color: '#f3f4f6', fontSize: '1.1rem', fontWeight: '600' }}>
          Hyperscaler Power Grid Allocation Matrix
        </h3>
        <p style={{ margin: 0, color: '#9ca3af', fontSize: '0.85rem' }}>
          Capacity deployment projections across custom XPU infrastructure targets (Gigawatts)[cite: 1]
        </p>
      </div>

      <div style={{ width: '100%', height: '380px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={powerGridData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
            <XAxis dataKey="year" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <YAxis 
              stroke="#9ca3af" 
              tick={{ fill: '#9ca3af', fontSize: 12 }} 
              unit=" GW" 
              domain={[0, 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '10px', fontSize: '0.82rem' }} 
              formatter={(value) => <span style={{ color: '#d1d5db' }}>{value}</span>}
            />
            <Bar dataKey="google" name="Google TPUs" stackId="gw" fill="#38bdf8" />
            <Bar dataKey="anthropic" name="Anthropic TPUs" stackId="gw" fill="#a855f7" />
            <Bar dataKey="openai" name="OpenAI Custom XPUs" stackId="gw" fill="#f59e0b" />
            <Bar dataKey="meta" name="Meta MTIA" stackId="gw" fill="#34d399" />
            <Bar dataKey="other" name="Other Customers" stackId="gw" fill="#6b7280" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}