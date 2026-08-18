import React from 'react';
import Plot from 'react-plotly.js';
import burnData from '../data/burn.json';

interface BurnDataPoint {
  period: string;
  timelineIndex: number;
  revenue: number;
  computeBurn: number;
  netLoss: number;
  label: string;
}

export default function BurnGraph(): React.ReactElement {
  const typedData = burnData as BurnDataPoint[];

  const periods = typedData.map((d) => d.period);
  const revenueValues = typedData.map((d) => d.revenue);
  const burnValues = typedData.map((d) => d.computeBurn);
  const textLabels = typedData.map((d) => d.label);

  return (
    <div style={{ position: 'relative', width: '100%', height: '600px', background: '#0b0f19', borderRadius: '12px', overflow: 'hidden', border: '1px solid #1f2937' }}>
      
      {/* Floating 2D Key Overlay Pinned to Top Right */}
      <div style={{
        position: 'absolute',
        top: '16px',             // Pinned to the top
        left: '16px',           // Pinned to the right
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
        <h4 style={{ margin: '0 0 8px 0', fontSize: '0.88rem', color: '#f87171', borderBottom: '1px solid #374151', paddingBottom: '4px' }}>
          Trajectory Metrics Key
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.78rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '10px', height: '10px', backgroundColor: '#ef4444', borderRadius: '2px', flexShrink: 0 }}></span>
            <span><strong>Compute Burn ($B):</strong> Cloud & Infrastructure Obligations</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '10px', height: '10px', backgroundColor: '#3b82f6', borderRadius: '2px', flexShrink: 0 }}></span>
            <span><strong>Revenue ($B):</strong> Booked & Annualized Run-Rate</span>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #374151', marginTop: '8px', paddingTop: '6px', color: '#9ca3af', fontSize: '0.74rem', lineHeight: '1.3' }}>
          <strong style={{ color: '#e5e7eb' }}>Gap Area:</strong> Net loss widening exponentially toward $800B+ 2030 obligations.
        </div>
      </div>

      {/* Plotly 3D Visualization */}
      <Plot
        data={[
          // 3D Line Path for Revenue
          {
            type: 'scatter3d',
            mode: 'lines+markers',
            name: 'Revenue ($B)',
            x: periods,
            y: revenueValues,
            z: revenueValues,
            text: textLabels,
            hoverinfo: 'text',
            marker: { size: 6, color: '#3b82f6' },
            line: { width: 6, color: '#3b82f6' }
          },
          // 3D Line Path for Compute Burn / Liabilities
          {
            type: 'scatter3d',
            mode: 'lines+markers',
            name: 'Compute Burn ($B)',
            x: periods,
            y: revenueValues,
            z: burnValues,
            text: textLabels,
            hoverinfo: 'text',
            marker: { size: 8, color: '#ef4444' },
            line: { width: 8, color: '#ef4444' }
          }
        ]}
        layout={{
          autosize: true,
          paper_bgcolor: '#0b0f19',
          plot_bgcolor: '#0b0f19',
          font: { color: '#f3f4f6', family: 'system-ui, sans-serif' },
          scene: {
            xaxis: { title: 'Period', gridcolor: '#1f2937', zerolinecolor: '#374151' },
            yaxis: { title: 'Revenue ($B)', gridcolor: '#1f2937', zerolinecolor: '#374151' },
            zaxis: { title: 'Obligations / Burn ($B)', gridcolor: '#1f2937', zerolinecolor: '#374151' },
            camera: {
              eye: { x: 1.6, y: -1.6, z: 1.2 }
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