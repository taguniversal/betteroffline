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

// Data tracking Cloud Infra Revenue vs. Core Services/Licenses ($B & % Mix)
const cloudSplitData = [
  { year: 'FY2027 Proj', cloudRevenue: 56.60, coreServices: 32.82, cloudPct: 63.3 },
  { year: 'FY2028 Proj', cloudRevenue: 98.20, coreServices: 31.40, cloudPct: 75.8 },
  { year: 'FY2029 Proj', cloudRevenue: 150.40, coreServices: 31.70, cloudPct: 82.6 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const total = payload.reduce((acc: number, entry: any) => acc + (entry.value || 0), 0);
    const cloudEntry = payload.find((item: any) => item.dataKey === 'cloudRevenue');
    const cloudPct = cloudEntry ? ((cloudEntry.value / total) * 100).toFixed(1) : '0';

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
        <p style={{ margin: '0 0 6px 0', fontWeight: 'bold', color: '#38bdf8' }}>{label} Mix Breakdown</p>
        {payload.map((entry: any, index: number) => (
          <div key={`item-${index}`} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', margin: '4px 0' }}>
            <span style={{ color: entry.color }}>{entry.name}:</span>
            <span style={{ fontWeight: '600' }}>${entry.value.toFixed(2)}B</span>
          </div>
        ))}
        <div style={{ borderTop: '1px solid #374151', marginTop: '6px', paddingTop: '6px', display: 'flex', justifyContent: 'space-between' }}>
          <strong style={{ color: '#e5e7eb' }}>Total Net Revenue:</strong>
          <strong style={{ color: '#38bdf8' }}>${total.toFixed(2)}B</strong>
        </div>
        <div style={{ marginTop: '4px', display: 'flex', justifyContent: 'space-between', color: '#a855f7' }}>
          <strong>Cloud Infrastructure Share:</strong>
          <strong>{cloudPct}%</strong>
        </div>
      </div>
    );
  }
  return null;
};

export default function CloudRevenueSplitChart(): React.ReactElement {
  return (
    <div style={{
      width: '100%',
      backgroundColor: '#0b0f19',
      border: '1px solid #1f2937',
      borderRadius: '12px',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ margin: '0 0 4px 0', color: '#f3f4f6', fontSize: '1.1rem', fontWeight: '600' }}>
          Cloud Revenue Forecast vs. Core Services Split
        </h3>
        <p style={{ margin: 0, color: '#9ca3af', fontSize: '0.85rem' }}>
          Absolute revenue expansion ($B) and cloud market share absorption (% Mix)[cite: 1]
        </p>
      </div>

      <div style={{ width: '100%', height: '380px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={cloudSplitData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
            <XAxis dataKey="year" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <YAxis 
              stroke="#9ca3af" 
              tick={{ fill: '#9ca3af', fontSize: 12 }} 
              unit="B" 
              domain={[0, 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '10px', fontSize: '0.82rem' }} 
              formatter={(value) => <span style={{ color: '#d1d5db' }}>{value}</span>}
            />
            <Bar dataKey="cloudRevenue" name="Cloud Infra Revenue" stackId="rev" fill="#0284c7" />
            <Bar dataKey="coreServices" name="Core Services & Software Licenses" stackId="rev" fill="#475569" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}