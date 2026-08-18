import React from 'react';
import Plot from 'react-plotly.js';
import subData from '../data/subscriptions.json';

interface SubDataPoint {
  period: string;
  timelineIndex: number;
  paidSubsM: number;
  costPerQuery: number;
  monthlyServingCostM: number;
  label: string;
}

export default function SubscriptionGraph(): React.ReactElement {
  const typedData = subData as SubDataPoint[];

  const periods = typedData.map((d) => d.period);
  const paidSubs = typedData.map((d) => d.paidSubsM);
  const servingCosts = typedData.map((d) => d.monthlyServingCostM);
  const labels = typedData.map((d) => d.label);

  return (
    <div style={{ position: 'relative', width: '100%', height: '600px', background: '#0b0f19', borderRadius: '12px', overflow: 'hidden', border: '1px solid #1f2937' }}>
      
      {/* Floating 2D Key Overlay (Pinned Left) */}
      <div style={{
        position: 'absolute',
        top: '16px',
        left: '16px',
        zIndex: 10,
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        backdropFilter: 'blur(8px)',
        border: '1px solid #374151',
        borderRadius: '8px',
        padding: '12px 16px',
        color: '#f3f4f6',
        fontSize: '0.82rem',
        maxWidth: '300px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
      }}>
        <h4 style={{ margin: '0 0 8px 0', fontSize: '0.88rem', color: '#f59e0b', borderBottom: '1px solid #374151', paddingBottom: '4px' }}>
          Subscription & Unit Economics Key
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.78rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '10px', height: '10px', backgroundColor: '#f59e0b', borderRadius: '2px', flexShrink: 0 }}></span>
            <span><strong>Paid Subs (M):</strong> $20/mo Plus tier active base</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '10px', height: '10px', backgroundColor: '#10b981', borderRadius: '2px', flexShrink: 0 }}></span>
            <span><strong>Serving Cost ($M/mo):</strong> Total inference cluster overhead</span>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #374151', marginTop: '8px', paddingTop: '6px', color: '#9ca3af', fontSize: '0.74rem', lineHeight: '1.3' }}>
          <strong style={{ color: '#e5e7eb' }}>Margin Compression:</strong> Subscriber erosion (amber) dropping alongside expanding serving costs (green).
        </div>
      </div>

      {/* 3D Scatter / Line Plot */}
      <Plot
        data={[
          // 1. Amber Line: Paid Subscribers (Millions)
          {
            type: 'scatter3d',
            mode: 'lines+markers',
            name: 'Paid Subs (M)',
            x: periods,
            y: paidSubs,
            z: paidSubs.map(() => 0), // Base plane on Z axis
            text: labels,
            hoverinfo: 'text',
            marker: { size: 7, color: '#f59e0b' },
            line: { width: 6, color: '#f59e0b' }
          },
          // 2. Green Line: Monthly Serving Costs ($M)
          {
            type: 'scatter3d',
            mode: 'lines+markers',
            name: 'Serving Cost ($M/mo)',
            x: periods,
            y: paidSubs.map(() => 0), // Base plane on Y axis
            z: servingCosts,
            text: labels,
            hoverinfo: 'text',
            marker: { size: 7, color: '#10b981' },
            line: { width: 6, color: '#10b981' }
          },
          // 3. Combined Path Trajectory (Connecting Both Axes)
          {
            type: 'scatter3d',
            mode: 'lines',
            name: 'Unit Trajectory',
            x: periods,
            y: paidSubs,
            z: servingCosts,
            text: labels,
            hoverinfo: 'text',
            line: { width: 3, color: '#6366f1', dash: 'dash' }
          }
        ]}
        layout={{
          autosize: true,
          paper_bgcolor: '#0b0f19',
          plot_bgcolor: '#0b0f19',
          font: { color: '#f3f4f6', family: 'system-ui, sans-serif' },
          scene: {
            xaxis: { title: 'Period', gridcolor: '#1f2937', zerolinecolor: '#374151' },
            yaxis: { title: 'Paid Subs (M)', gridcolor: '#1f2937', zerolinecolor: '#374151' },
            zaxis: { title: 'Serving Cost ($M/mo)', gridcolor: '#1f2937', zerolinecolor: '#374151' },
            camera: {
              eye: { x: -1.6, y: -1.6, z: 1.2 }
            }
          },
          margin: { l: 0, r: 0, b: 0, t: 20 },
          showlegend: false
        }}
        useResizeHandler={true}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}