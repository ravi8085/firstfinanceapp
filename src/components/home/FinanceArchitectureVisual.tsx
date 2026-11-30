import { ArrowUpRight, BarChart3, BriefcaseBusiness, CircleDollarSign, Goal, Landmark, ShieldCheck, Sparkles } from 'lucide-react';

const stages = [
  { icon: BriefcaseBusiness, label: 'Income', detail: 'Salary & cash flow', tag: '01' },
  { icon: ShieldCheck, label: 'Protection', detail: 'Buffer & cover', tag: '02' },
  { icon: BarChart3, label: 'Investments', detail: 'Risk & time horizon', tag: '03' },
  { icon: Goal, label: 'Life goals', detail: 'Plans that matter', tag: '04' },
];

export default function FinanceArchitectureVisual() {
  return <section className="finance-architecture" aria-labelledby="finance-architecture-title">
    <div className="finance-architecture-copy">
      <span className="finance-architecture-eyebrow"><Sparkles size={14}/> YOUR FINANCIAL SYSTEM</span>
      <h2 id="finance-architecture-title">Every part of your plan, <span>working together.</span></h2>
      <p>Bring income, protection, investing and future goals into one clear view.</p>
      <a href="/investments">Explore your options <ArrowUpRight size={16}/></a>
    </div>
    <div className="finance-architecture-screen" aria-label="Illustration of income, protection, investment choices and goals connected in one financial plan">
      <div className="finance-architecture-screen-top"><span><i/> CHANAKYA · PLAN OVERVIEW</span><span>PERSONAL FINANCE / IN</span></div>
      <div className="finance-architecture-gridline" aria-hidden="true"/>
      <div className="finance-architecture-route" aria-hidden="true"><svg viewBox="0 0 800 180" preserveAspectRatio="none"><path d="M80 90H270M300 90H480M510 90H700"/><circle cx="80" cy="90" r="5"/><circle cx="290" cy="90" r="5"/><circle cx="500" cy="90" r="5"/><circle cx="700" cy="90" r="5"/></svg></div>
      <div className="finance-architecture-nodes">{stages.map(({ icon: Icon, label, detail, tag }, index) => <article className={`finance-architecture-node node-${index + 1}`} key={label}><span className="finance-architecture-node-tag">{tag}</span><span className="finance-architecture-node-icon"><Icon size={19}/></span><strong>{label}</strong><small>{detail}</small></article>)}</div>
      <div className="finance-architecture-output"><div className="finance-architecture-output-icon"><CircleDollarSign size={19}/></div><div><span>YOUR NEXT STEP</span><strong>A plan shaped around you</strong></div><div className="finance-architecture-output-status"><i/> READY TO EXPLORE</div></div>
      <div className="finance-architecture-side-label"><Landmark size={13}/> INDIA · GOALS · INVESTMENTS</div>
    </div>
  </section>;
}
