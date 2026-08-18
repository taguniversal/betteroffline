import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// Data tracking customer revenue concentration shifts year-over-year (%)
const concentrationData = [
  { period: '2024 Base', customerA: 82, customerB: 5, customerC: 0, others: 13 },
  { period: '2025 Prior', customerA: 71, customerB: 12, customerC: 2, others: 15 },
  { period: '2026 Target', customerA: 36, customerB: 26, customerC: 10, others: 28 },
  { period: '2027 Proj', customerA: 30, customerB: 28, customerC: 18, others: 24 },
  { period: '2028 Proj', customerA: 25, customerB: 30, customerC: 22, others: 23 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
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
        <p style={{ margin: '0 0 6px 0', fontWeight: 'bold', color: '#60a5fa' }}>{label} Revenue Share</p>
        {payload.map((entry: any, index: number) => (
          <div key={`item-${index}`} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', margin: '4px 0' }}>
            <span style={{ color: entry.color }}>{entry.name}:</span>
            <span style={{ fontWeight: '600' }}>{entry.value}%</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function RevenueConcentrationChart(): React.ReactElement {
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
          Hyperscaler Revenue Concentration Shift
        </h3>
        <p style={{ margin: 0, color: '#9ca3af', fontSize: '0.85rem' }}>
          Customer concentration curves showing diversification across major hyperscale accounts (% share)[cite: 1]
        </p>
      </div>

      <div style={{ width: '100%', height: '380px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={concentrationData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="colorA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="colorB" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="colorC" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="colorOthers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
            <XAxis dataKey="period" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <YAxis 
              stroke="#9ca3af" 
              tick={{ fill: '#9ca3af', fontSize: 12 }} 
              unit="%" 
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '10px', fontSize: '0.82rem' }} 
              formatter={(value) => <span style={{ color: '#d1d5db' }}>{value}</span>}
            />
            <Area type="monotone" dataKey="customerA" name="Customer A" stackId="1" stroke="#ef4444" fill="url(#colorA)" />
            <Area type="monotone" dataKey="customerB" name="Customer B" stackId="1" stroke="#3b82f6" fill="url(#colorB)" />
            <Area type="monotone" dataKey="customerC" name="Customer C" stackId="1" stroke="#10b981" fill="url(#colorC)" />
            <Area type="monotone" dataKey="others" name="Other Hyperscalers" stackId="1" stroke="#8b5cf6" fill="url(#colorOthers)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}