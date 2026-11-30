import { useMemo, useState, type ChangeEvent } from 'react';
import { ArrowRight, BadgeIndianRupee, BookOpenCheck, Calculator, CircleHelp, Landmark, ReceiptText, ShieldCheck } from 'lucide-react';
import PublicHeader from '@/components/PublicHeader';
import './tax-information.css';

const inr = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.max(0, amount));

function newRegimeTax(taxableIncome: number) {
  const bands = [
    { limit: 400000, rate: 0.00 },
    { limit: 800000, rate: 0.05 },
    { limit: 1200000, rate: 0.10 },
    { limit: 1600000, rate: 0.15 },
    { limit: 2000000, rate: 0.20 },
    { limit: 2400000, rate: 0.25 },
    { limit: Number.POSITIVE_INFINITY, rate: 0.30 },
  ];
  let tax = 0;
  let previous = 0;
  for (const band of bands) {
    const taxableInBand = Math.max(0, Math.min(taxableIncome, band.limit) - previous);
    tax += taxableInBand * band.rate;
    previous = band.limit;
    if (taxableIncome <= band.limit) break;
  }

  // Resident individual rebate up to ₹12 lakh; marginal relief just above that threshold.
  if (taxableIncome <= 1200000) tax = Math.max(0, tax - 60000);
  else tax = Math.min(tax, taxableIncome - 1200000);
  return tax * 1.04;
}

export default function TaxInformationPage({ embedded = false }: { embedded?: boolean }) {
  const [annualGross, setAnnualGross] = useState(1200000);
  const [monthlyPf, setMonthlyPf] = useState(1800);
  const [monthlyOther, setMonthlyOther] = useState(500);

  const estimate = useMemo(() => {
    const standardDeduction = Math.min(annualGross, 75000);
    const taxableIncome = Math.max(0, annualGross - standardDeduction);
    const annualTax = newRegimeTax(taxableIncome);
    const monthlyTax = annualTax / 12;
    const monthlyGross = annualGross / 12;
    const monthlyTakeHome = Math.max(0, monthlyGross - monthlyTax - monthlyPf - monthlyOther);
    return { standardDeduction, taxableIncome, annualTax, monthlyTax, monthlyGross, monthlyTakeHome };
  }, [annualGross, monthlyPf, monthlyOther]);

  const updateNumber = (setter: (value: number) => void, max = 5000000) => (event: ChangeEvent<HTMLInputElement>) => setter(Math.max(0, Math.min(max, Number(event.target.value) || 0)));

  return <div className={`tax-page${embedded ? ' tax-embedded' : ''}`}>{!embedded && <PublicHeader activeHref="/tax-information" />}<main className="tax-main">
    <header className="tax-heading"><span className="tax-eyebrow"><ReceiptText size={17}/> TAX & SALARY TOOLS</span><h1>Understand your tax.<br/><em>Know your take-home.</em></h1><p>A practical guide to India’s new tax regime and an estimate of monthly salary after tax and payroll deductions.</p></header>

    <section className="tax-calculator" aria-labelledby="take-home-title">
      <div className="tax-calculator-title"><div><span className="tax-eyebrow">TAX YEAR 2026–27 · NEW REGIME</span><h2 id="take-home-title">Take-home salary calculator</h2><p>Enter annual gross salary and monthly deductions to see an illustrative estimate.</p></div><span className="tax-title-icon"><Calculator size={23}/></span></div>
      <div className="tax-calculator-grid">
        <form className="tax-inputs" onSubmit={event => event.preventDefault()}>
          <label>Annual gross salary <span>(₹)</span><input type="number" inputMode="numeric" min="0" max="5000000" step="10000" value={annualGross} onChange={updateNumber(setAnnualGross, 5000000)}/><small>Salary before employee deductions; excludes employer PF, gratuity and non-cash CTC. Calculator limit: ₹50 lakh.</small></label>
          <label>Employee PF contribution <span>(₹ / month)</span><input type="number" inputMode="numeric" min="0" step="100" value={monthlyPf} onChange={updateNumber(setMonthlyPf)}/></label>
          <label>Other payroll deductions <span>(₹ / month)</span><input type="number" inputMode="numeric" min="0" step="100" value={monthlyOther} onChange={updateNumber(setMonthlyOther)}/><small>For example: professional tax or employee insurance. Enter zero if none.</small></label>
        </form>
        <section className="takehome-result" aria-live="polite"><span>Estimated monthly take-home</span><strong>{inr(estimate.monthlyTakeHome)}</strong><div className="takehome-bar" aria-label="Monthly salary breakdown"><i style={{ width: `${Math.max(0, Math.min(100, estimate.monthlyTakeHome / Math.max(estimate.monthlyGross, 1) * 100))}%` }}/></div><div className="takehome-lines"><div><span>Monthly gross salary</span><b>{inr(estimate.monthlyGross)}</b></div><div><span>Estimated income tax / month</span><b>− {inr(estimate.monthlyTax)}</b></div><div><span>Employee PF / month</span><b>− {inr(monthlyPf)}</b></div><div><span>Other payroll deductions / month</span><b>− {inr(monthlyOther)}</b></div></div><p>Estimated annual income tax: <b>{inr(estimate.annualTax)}</b></p></section>
      </div>
      <div className="tax-calculation-note"><CircleHelp size={17}/><p>Uses the ₹75,000 standard deduction, new-regime slabs, resident-individual rebate up to ₹12 lakh and 4% cess. Approximate result; special-rate income, surcharge, employer benefits and personal tax adjustments are not included.</p></div>
    </section>

    <section className="tax-facts" aria-labelledby="tax-facts-title"><div className="tax-section-heading"><span className="tax-eyebrow">THE BASICS</span><h2 id="tax-facts-title">New tax regime at a glance</h2><p>Rates below apply to taxable income for tax year 2026–27. Salary tax calculations may depend on more than salary alone.</p></div>
      <div className="tax-facts-grid">
        <article className="tax-fact-card"><span className="tax-fact-icon"><BadgeIndianRupee size={20}/></span><h3>Tax slabs</h3><div className="slab-list"><div><span>Up to ₹4 lakh</span><b>Nil</b></div><div><span>₹4–8 lakh</span><b>5%</b></div><div><span>₹8–12 lakh</span><b>10%</b></div><div><span>₹12–16 lakh</span><b>15%</b></div><div><span>₹16–20 lakh</span><b>20%</b></div><div><span>₹20–24 lakh</span><b>25%</b></div><div><span>Above ₹24 lakh</span><b>30%</b></div></div><p>Rates are progressive: each rate applies only to income in its band.</p></article>
        <article className="tax-fact-card"><span className="tax-fact-icon"><ShieldCheck size={20}/></span><h3>Standard deduction & rebate</h3><p>Salaried taxpayers can claim a standard deduction of up to <b>₹75,000</b> under the new regime.</p><p>For a resident individual with eligible normal income up to <b>₹12 lakh</b>, a rebate of up to <b>₹60,000</b> can reduce tax to nil. Marginal relief may apply just above the threshold.</p><p className="tax-fact-emphasis">Health and education cess is 4% of tax.</p></article>
        <article className="tax-fact-card"><span className="tax-fact-icon"><Landmark size={20}/></span><h3>What about deductions?</h3><p>The new regime is the default. Many popular personal deductions and exemptions available under the old regime—such as common 80C and 80D claims—generally cannot be claimed under the new regime.</p><p>Some exceptions may apply, including eligible employer contributions. Check eligibility and compare regimes using current official rules.</p></article>
      </div>
    </section>

    <section className="tax-next-step"><div className="tax-next-icon"><BookOpenCheck size={22}/></div><div><span className="tax-eyebrow">MAKE IT PERSONAL</span><h2>Use your real payslip details</h2><p>Compare this estimate with your employer’s salary structure and the official tax estimator before making tax or investment decisions.</p></div><a href="https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/income-tax-calculator-um" target="_blank" rel="noreferrer">Official tax estimator <ArrowRight size={17}/></a></section>
    <footer className="tax-sources"><span>OFFICIAL REFERENCES</span><a href="https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/objective-and-scope-new-act-faq?mobile-app=1" target="_blank" rel="noreferrer">Income Tax Department: Tax Year 2026–27</a><a href="https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/itr-2/itr-2-faqs?mobile-app=1" target="_blank" rel="noreferrer">Income Tax Department: Slabs and rebate reference</a><a href="https://www.incometax.gov.in/iec/foportal/sites/default/files/2026-05/CBDT_e-Filing_ITR%201_Validation%20Rules_AY%202026-27.pdf" target="_blank" rel="noreferrer">CBDT: ₹75,000 standard deduction limit</a><p>This page is general information and an estimate, not tax, legal or investment advice. The calculator simplifies salary tax and excludes special-rate income and surcharge. Tax rules can change; confirm your situation with the official estimator or a qualified tax professional.</p></footer>
  </main></div>;
}
