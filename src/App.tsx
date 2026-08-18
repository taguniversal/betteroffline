import React from 'react';
import OrgChartGraph from './components/OrgChartGraph';
import BurnGraph from './components/BurnGraph';
import SubscriptionGraph from './components/SubscriptionGraph';
import CloudMatrixGraph from './components/CloudMatrixGraph';
import CompetitorGraph from './components/CompetitorGraph';
import PowerGridAllocationChart from './components/PowerGridAllocationChart';
import RevenueConcentrationChart from './components/RevenueConcentrationChart';

const NarrativePanel: React.FC<{ title: string; paragraphs: string[] }> = ({ title, paragraphs }) => (
  <div style={{
    backgroundColor: '#0f172a',
    border: '1px solid #1e293b',
    borderRadius: '12px',
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '0.85rem',
    minWidth: 0
  }}>
    <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#94a3b8', fontWeight: 600, letterSpacing: '0.025em' }}>
      {title}
    </h3>
    {paragraphs.map((p, idx) => (
      <p key={idx} style={{ margin: 0, color: '#64748b', fontSize: '0.875rem', lineHeight: '1.6' }}>
        {p}
      </p>
    ))}
  </div>
);

// Grid section wrapper helper
const SectionGrid: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '1.5rem',
    alignItems: 'stretch',
    width: '100%'
  }}>
    {children}
  </div>
);

export default function App(): React.ReactElement {
  return (
    <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem', fontFamily: 'system-ui, sans-serif', color: '#f3f4f6', backgroundColor: '#030712', minHeight: '100vh' }}>
      <header style={{ marginBottom: '3.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: '#f8fafc' }}>OpenAI Financial & Capital Landscape</h1>
        <p style={{ color: '#64748b', fontSize: '1rem' }}>3D Interactive Visualizations & Deep Financial Narrative</p>
      </header>

      {/* Section 1 */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem', color: '#e2e8f0' }}>1. Entity & Infrastructure Capital Web</h2>
        <SectionGrid>
          <div style={{ minWidth: 0, width: '100%' }}>
            <OrgChartGraph />
          </div>
          <NarrativePanel 
            title="Structural Capital Web & Partner Constraints"
            paragraphs={[
              "OpenAI's operational model relies on a complex web connecting the Non-Profit board, the For-Profit LLC, and Microsoft's capital deployment vehicle. Unlike traditional tech firms, revenue returns are capped and strictly governed by specialized profit-share tiers.",
              "Microsoft's multi-billion dollar compute commitments grant them exclusive hosting rights on Azure. However, this creates a tight dependency: capital invested by Microsoft returns directly back to Azure as compute spend, keeping OpenAI tethered to infrastructure overhead rather than retained earnings."
            ]}
          />
        </SectionGrid>
      </section>

      {/* Section 2 */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem', color: '#e2e8f0' }}>2. Revenue vs. Compute Burn Trajectory</h2>
        <SectionGrid>
          <div style={{ minWidth: 0, width: '100%' }}>
            <BurnGraph />
          </div>
          <NarrativePanel 
            title="Scaling Asynchrony & Cash Drain"
            paragraphs={[
              "While gross revenue continues to project upward, training and inference infrastructure costs scale at an exponential rate. Next-generation frontier model training run-rates outpace subscription ARR expansion.",
              "As training costs escalate from tens of millions to tens of billions per run, the gap between top-line revenue and operating losses widens into a steep cumulative capital deficit, driving continuous reliance on venture and debt dilutive raises."
            ]}
          />
        </SectionGrid>
      </section>

      {/* Section 3 */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem', color: '#e2e8f0' }}>3. ChatGPT Plus Subscription & Serving Cost Squeeze</h2>
        <SectionGrid>
          <div style={{ minWidth: 0, width: '100%' }}>
            <SubscriptionGraph />
          </div>
          <NarrativePanel 
            title="Unit Economic Margin Compression"
            paragraphs={[
              "The $20/month tier for ChatGPT Plus creates a persistent unit economics squeeze. As user prompts shift toward multi-modal inputs, extended reasoning chains (o1/o3-class models), and high-frequency agentic tasks, compute overhead per active subscriber explodes.",
              "Even as subscriber acquisition plateaus, total inference cluster serving costs scale upward. The gap between flat monthly subscriber fees and variable infrastructure overhead compresses gross operational margins down toward negative territory."
            ]}
          />
        </SectionGrid>
      </section>

      {/* Section 4 */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem', color: '#e2e8f0' }}>4. Multi-Cloud Provider Obligation Matrix</h2>
        <SectionGrid>
          <div style={{ minWidth: 0, width: '100%' }}>
            <CloudMatrixGraph />
          </div>
          <NarrativePanel 
            title="Multi-Cloud Liabilities & Vendor Diversification"
            paragraphs={[
              "To satisfy training demand beyond single-datacenter limits, OpenAI has diversified compute obligations across Microsoft Azure, Oracle Cloud Infrastructure (OCI), AWS, and Google Cloud TPU clusters.",
              "These contractual commitments total tens of billions annually in non-cancelable compute liabilities. This multi-cloud footprint avoids localized GPU capacity bottlenecks but creates massive fixed operational overhead regardless of revenue performance."
            ]}
          />
        </SectionGrid>
      </section>

      {/* Section 5 */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem', color: '#e2e8f0' }}>5. Competitor Valuation vs. Capital Burn Surface</h2>
        <SectionGrid>
          <div style={{ minWidth: 0, width: '100%' }}>
            <CompetitorGraph />
          </div>
          <NarrativePanel 
            title="Capital Efficiency & Public Liquidity Horizons"
            paragraphs={[
              "Comparing OpenAI and Anthropic highlights two distinct capital strategies leading into their target public liquidity windows. OpenAI targets massive $1T+ valuation metrics but carries an unmatched $100B+ annual capital burn trajectory.",
              "Anthropic maintains a leaner compute footprint and enterprise focus, achieving lower relative capital deficits per valuation tier. The contrast illustrates how capital intensity directly dictates pre-IPO liquidity demands across frontier AI labs."
            ]}
          />
        </SectionGrid>
      </section>

      {/* Section 6 */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem', color: '#e2e8f0' }}>6. Hyperscaler Power Grid Allocation Matrix</h2>
        <SectionGrid>
          <div style={{ minWidth: 0, width: '100%' }}>
            <PowerGridAllocationChart />
          </div>
          <NarrativePanel 
            title="Infrastructure Power Scaling & XPU Capacity"
            paragraphs={[
              "As compute infrastructure expands from physical racks into raw gigawatt (GW) grid allocations, custom XPU capacity requirements surge across hyperscalers and frontier labs.",
              "Tracking power capacity trajectories from 0.61 GW in FY23 up to 13.75 GW by FY29 underscores the transition toward custom ASIC silicon (TPUs, MTIA, Custom XPUs) to bound long-term power consumption and datacenter operating expenses."
            ]}
          />
        </SectionGrid>
      </section>

      {/* Section 7 */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem', color: '#e2e8f0' }}>7. Hyperscaler Revenue Concentration Curve</h2>
        <SectionGrid>
          <div style={{ minWidth: 0, width: '100%' }}>
            <RevenueConcentrationChart />
          </div>
          <NarrativePanel 
            title="Revenue Diversification & Account Concentration Risk"
            paragraphs={[
              "Single-customer revenue reliance presents a significant vulnerability for custom silicon suppliers. Over-reliance on anchor accounts leaves top-line financial performance exposed to individual client architectural shifts or capital expenditure pullbacks.",
              "The concentration curve illustrates a structural transition: anchor customer revenue share compresses from 71% down to 36%, offset by rapid expansion across secondary hyperscale accounts (Customer B at 26% and Customer C at 10%)."
            ]}
          />
        </SectionGrid>
      </section>
    </main>
  );
}