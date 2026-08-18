import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// Trajectory comparison ($B) - Headline vs Baseline (Without OpenAI/Anthropic)
const impactData = [
  { year: '2026E', headline: 121.70, baseline: 21.70, aiDelta: 100.00 },
  { year: '2027E', headline: 280.50, baseline: 52.30, aiDelta: 228.20 },
  { year: '2028E', headline: 540.20, baseline: 98.10, aiDelta: 442.10 },
  { year: '2029E', headline: 973.60, baseline: 173.60, aiDelta: 800.00 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const headline = payload.find((item: any) => item.dataKey === 'headline')?.value || 0;
    const baseline = payload.find((item: any) => item.dataKey === 'baseline')?.value || 0;
    const delta = headline - baseline;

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
        <p style={{ margin: '0 0 6px 0', fontWeight: 'bold', color: '#f59e0b' }}>{label} Financial Projection</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', margin: '4px 0' }}>
          <span style={{ color: '#f59e0b' }}>Total Headline Trajectory:</span>
          <span style={{ fontWeight: '600' }}>${headline.toFixed(2)}B</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', margin: '4px 0' }}>
          <span style={{ color: '#6b7280' }}>Ex-Frontier Labs Baseline:</span>
          <span style={{ fontWeight: '600' }}>${baseline.toFixed(2)}B</span>
        </div>
        <div style={{ borderTop: '1px solid #374151', marginTop: '6px', paddingTop: '6px', display: 'flex', justifyContent: 'space-between', color: '#10b981' }}>
          <strong>Frontier Lab Delta (AI Models):</strong>
          <strong>+${delta.toFixed(2)}B</strong>
        </div>
      </div>
    );
  }
  return null;
};

export default function FrontierLabImpactChart(): React.ReactElement {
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
          Frontier AI Lab Impact Projection
        </h3>
        <p style={{ margin: 0, color: '#9ca3af', fontSize: '0.85rem' }}>
          Headline revenue growth comparison: Total trajectory vs. baseline ex-OpenAI/Anthropic ($B)[cite: 1]
        </p>
      </div>

      <div style={{ width: '100%', height: '380px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={impactData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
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
            <Line 
              type="monotone" 
              dataKey="headline" 
              name="Headline Trajectory (With OpenAI / Anthropic)" 
              stroke="#f59e0b" 
              strokeWidth={3}
              dot={{ r: 5, fill: '#f59e0b' }} 
              activeDot={{ r: 7 }}
            />
            <Line 
              type="monotone" 
              dataKey="baseline" 
              name="Baseline Trajectory (Excluding Frontier Labs)" 
              stroke="#6b7280" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ r: 4, fill: '#6b7280' }} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}