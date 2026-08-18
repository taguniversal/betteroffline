import React, { useRef, useEffect, useState } from 'react';
import ForceGraph3D from 'react-force-graph-3d';
import SpriteText from 'three-spritetext';
import graphData from '../data/orgchart.json';

export default function OrgChartGraph(): React.ReactElement {
  const fgRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 600 });

  // Dynamically track parent container size for Three.js viewport
  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setDimensions({
          width: entry.contentRect.width,
          height: 600
        });
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // Shift camera view to position graph higher and closer to top-left
  useEffect(() => {
    if (fgRef.current && dimensions.width > 0) {
      // Set initial camera position: [x, y, z]
      // Bringing z closer (180 instead of default ~300) zooms in to fill space
      fgRef.current.cameraPosition({ x: 30, y: -40, z: 180 });
    }
  }, [dimensions]);

  // Color palette for financial entity types
  const getGroupColor = (group: number) => {
    switch (group) {
      case 1: return '#38bdf8'; // Sky Blue (AI Labs)
      case 2: return '#a855f7'; // Purple (Cloud Providers)
      case 3: return '#34d399'; // Emerald Green (Capital Sources)
      case 4: return '#f59e0b'; // Amber (Public Markets)
      default: return '#ffffff';
    }
  };

  return (
    <div 
      ref={containerRef}
      style={{ position: 'relative', width: '100%', height: '600px', background: '#0b0f19', borderRadius: '12px', overflow: 'hidden', border: '1px solid #1f2937' }}
    >
      
      {/* Floating 2D Key Overlay Pinned to Bottom Right */}
      <div style={{
        position: 'absolute',
        bottom: '16px',
        right: '16px',
        zIndex: 10,
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        backdropFilter: 'blur(8px)',
        border: '1px solid #374151',
        borderRadius: '8px',
        padding: '12px 16px',
        color: '#f3f4f6',
        fontSize: '0.82rem',
        maxWidth: '320px',
        width: '100%',
        minWidth: 0,
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
      }}>
        <h4 style={{ margin: '0 0 8px 0', fontSize: '0.88rem', color: '#60a5fa', borderBottom: '1px solid #374151', paddingBottom: '4px' }}>
          Network & Capital Flow Key
        </h4>

        {/* Node Categories - 2 Column Compact Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#34d399', flexShrink: 0 }}></span>
            <span><strong>Capital:</strong> Inflows</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#38bdf8', flexShrink: 0 }}></span>
            <span><strong>Labs:</strong> AI Developers</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#a855f7', flexShrink: 0 }}></span>
            <span><strong>Cloud:</strong> Compute</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f59e0b', flexShrink: 0 }}></span>
            <span><strong>Exit:</strong> IPO Markets</span>
          </div>
        </div>

        {/* Dynamic Flow Explanation */}
        <div style={{ borderTop: '1px solid #374151', paddingTop: '6px', color: '#9ca3af', fontSize: '0.75rem', lineHeight: '1.3' }}>
          <strong style={{ color: '#e5e7eb' }}>Particles:</strong> Direct capital inflows & $800B+ cloud obligations.
        </div>
      </div>

      {/* 3D Force Graph */}
      {dimensions.width > 0 && (
        <ForceGraph3D
          ref={fgRef}
          width={dimensions.width}
          height={dimensions.height}
          graphData={graphData}
          nodeVal={(node: any) => node.val}
          
          // Render 3D Sprite labels styled by node category
          nodeThreeObject={(node: any) => {
            const sprite = new SpriteText(node.id);
            sprite.color = '#ffffff';
            sprite.textHeight = 5.5;
            sprite.backgroundColor = 'rgba(15, 23, 42, 0.9)';
            sprite.padding = [3, 2];
            sprite.borderRadius = 3;
            sprite.borderWidth = 1;
            sprite.borderColor = getGroupColor(node.group);
            return sprite;
          }}
          nodeRelSize={6}
          
          // Link styling to reflect financial relationships
          linkLabel={(link: any) => `<div style="padding: 6px 10px; background: rgba(15, 23, 42, 0.95); color: #f3f4f6; border-radius: 4px; border: 1px solid #374151; font-size: 0.8em">
            <strong style="color: #38bdf8">Flow / Contract:</strong><br/>${link.relationship}
          </div>`}
          linkColor={() => '#4b5563'}
          linkWidth={(link: any) => link.value / 2.5}
          linkDirectionalParticles={4}
          linkDirectionalParticleSpeed={0.007}
          linkDirectionalParticleWidth={2.5}
          linkDirectionalParticleColor={(link: any) => getGroupColor(link.source.group || 1)}
          backgroundColor="#0b0f19"
        />
      )}
    </div>
  );
}