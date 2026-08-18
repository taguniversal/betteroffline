import React from 'react';
import Plot from 'react-plotly.js';
import competitorData from '../data/competitors.json';

interface CompetitorDataPoint {
  lab: string;
  period: string;
  valuationB: number;
  annualCapitalNeedB: number;
  runwayDeficitB: number;
  label: string;
}

export default function CompetitorGraph(): React.ReactElement {
  const typedData = competitorData as CompetitorDataPoint[];

  const openAiData = typedData.filter((d) => d.lab === 'OpenAI');
  const anthropicData = typedData.filter((d) => d.lab === 'Anthropic');

  return (
    <div style={{ position: 'relative', width: '100%', height: '600px', background: '#0b0f19', borderRadius: '12px', overflow: 'hidden', border: '1px solid #1f2937' }}>
      
      {/* Floating 2D Key Overlay */}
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
        maxWidth: '310px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
      }}>
        <h4 style={{ margin: '0 0 8px 0', fontSize: '0.88rem', color: '#38bdf8', borderBottom: '1px solid #374151', paddingBottom: '4px' }}>
          Lab Valuation vs. Capital Deficit
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.78rem', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '10px', height: '10px', backgroundColor: '#38bdf8', borderRadius: '2px', flexShrink: 0 }}></span>
            <span><strong>OpenAI:</strong> Exponential burn & $1.5T valuation target</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '10px', height: '10px', backgroundColor: '#f43f5e', borderRadius: '2px', flexShrink: 0 }}></span>
            <span><strong>Anthropic:</strong> Controlled capital burn & IPO push</span>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #374151', paddingTop: '6px', color: '#9ca3af', fontSize: '0.74rem', lineHeight: '1.3' }}>
          <strong style={{ color: '#e5e7eb' }}>Valuation Divergence:</strong> Compares target valuations against accelerating annual capital requirements.
        </div>
      </div>

      {/* 3D Plotly Trajectory */}
      <Plot
        data={[
          // 1. OpenAI Trajectory Path
          {
            type: 'scatter3d',
            mode: 'lines+markers',
            name: 'OpenAI',
            x: openAiData.map((d) => d.valuationB),
            y: openAiData.map((d) => d.annualCapitalNeedB),
            z: openAiData.map((d) => Math.abs(d.runwayDeficitB)),
            text: openAiData.map((d) => `${d.period}: ${d.label}`),
            hoverinfo: 'text',
            marker: { size: 8, color: '#38bdf8' },
            line: { width: 7, color: '#38bdf8' }
          },
          // 2. Anthropic Trajectory Path
          {
            type: 'scatter3d',
            mode: 'lines+markers',
            name: 'Anthropic',
            x: anthropicData.map((d) => d.valuationB),
            y: anthropicData.map((d) => d.annualCapitalNeedB),
            z: anthropicData.map((d) => Math.abs(d.runwayDeficitB)),
            text: anthropicData.map((d) => `${d.period}: ${d.label}`),
            hoverinfo: 'text',
            marker: { size: 8, color: '#f43f5e' },
            line: { width: 7, color: '#f43f5e' }
          }
        ]}
        layout={{
          autosize: true,
          paper_bgcolor: '#0b0f19',
          plot_bgcolor: '#0b0f19',
          font: { color: '#f3f4f6', family: 'system-ui, sans-serif' },
          scene: {
            xaxis: { title: 'Target Valuation ($B)', gridcolor: '#1f2937', zerolinecolor: '#374151' },
            yaxis: { title: 'Annual Capital Need ($B/yr)', gridcolor: '#1f2937', zerolinecolor: '#374151' },
            zaxis: { title: 'Cumulative Runway Deficit ($B)', gridcolor: '#1f2937', zerolinecolor: '#374151' },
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