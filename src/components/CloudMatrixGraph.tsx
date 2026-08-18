import React from 'react';
import Plot from 'react-plotly.js';
import matrixData from '../data/cloudMatrix.json';

interface MatrixDataPoint {
  period: string;
  provider: string;
  amountB: number;
  label: string;
}

export default function CloudMatrixGraph(): React.ReactElement {
  const typedData = matrixData as MatrixDataPoint[];

  const periods = Array.from(new Set(typedData.map((d) => d.period)));
  const providers = ['Microsoft Azure', 'Oracle Cloud', 'AWS', 'Google Cloud'];

  // Provider colors
  const providerColors: Record<string, string> = {
    'Microsoft Azure': '#0078d4',
    'Oracle Cloud': '#f80000',
    'AWS': '#ff9900',
    'Google Cloud': '#34a853'
  };

  // Construct 3D Mesh / Bar representations per provider
  const traces = providers.map((provider) => {
    const providerData = typedData.filter((d) => d.provider === provider);
    const xValues = providerData.map((d) => d.period);
    const yValues = providerData.map(() => provider);
    const zValues = providerData.map((d) => d.amountB);
    const labels = providerData.map((d) => d.label);

    return {
      type: 'scatter3d' as const,
      mode: 'lines+markers' as const,
      name: provider,
      x: xValues,
      y: yValues,
      z: zValues,
      text: labels,
      hoverinfo: 'text' as const,
      marker: {
        size: 9,
        color: providerColors[provider] || '#ffffff'
      },
      line: {
        width: 7,
        color: providerColors[provider] || '#ffffff'
      }
    };
  });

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
        <h4 style={{ margin: '0 0 8px 0', fontSize: '0.88rem', color: '#a855f7', borderBottom: '1px solid #374151', paddingBottom: '4px' }}>
          Multi-Cloud Obligation Key
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '0.78rem', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#0078d4', flexShrink: 0 }}></span>
            <span><strong>Azure:</strong> Lead Partner</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f80000', flexShrink: 0 }}></span>
            <span><strong>Oracle:</strong> OCI Clusters</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ff9900', flexShrink: 0 }}></span>
            <span><strong>AWS:</strong> Compute Reserve</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#34a853', flexShrink: 0 }}></span>
            <span><strong>Google:</strong> TPU Capacity</span>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #374151', paddingTop: '6px', color: '#9ca3af', fontSize: '0.74rem', lineHeight: '1.3' }}>
          <strong style={{ color: '#e5e7eb' }}>Liability Exposure:</strong> Tracks scaling contractual compute commitments through 2027.
        </div>
      </div>

      {/* 3D Plotly Matrix */}
      <Plot
        data={traces}
        layout={{
          autosize: true,
          paper_bgcolor: '#0b0f19',
          plot_bgcolor: '#0b0f19',
          font: { color: '#f3f4f6', family: 'system-ui, sans-serif' },
          scene: {
            xaxis: { title: 'Period', gridcolor: '#1f2937', zerolinecolor: '#374151' },
            yaxis: { title: 'Cloud Provider', gridcolor: '#1f2937', zerolinecolor: '#374151' },
            zaxis: { title: 'Obligation ($B)', gridcolor: '#1f2937', zerolinecolor: '#374151' },
            camera: {
              eye: { x: 1.7, y: -1.7, z: 1.3 }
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