import { formatCurrency } from '@/data/investmentData';

const mix = [
  { name: 'Bank deposits / short-term reserves', risk: 'Lower', share: 15, tax: 'No general investment deduction; interest may be taxable.' },
  { name: 'PPF / EPF', risk: 'Lower, with lock-in', share: 20, tax: 'Qualifying contributions may count toward the shared specified-savings limit in an eligible regime; scheme exemption conditions apply.' },
  { name: 'Diversified debt mutual funds', risk: 'Low to high by scheme', share: 20, tax: 'No general investment deduction; tax on gains depends on the fund and current rules.' },
  { name: 'Diversified equity mutual funds', risk: 'High to very high by scheme', share: 35, tax: 'Only qualifying ELSS tax-saver funds may be eligible for a deduction; ordinary equity funds are not.' },
  { name: 'Gold fund / ETF', risk: 'Market risk', share: 10, tax: 'No general deduction for buying gold funds; gains follow applicable tax rules.' },
];

export default function DiversifiedTarget({ salary, surplus, emergencyGap }: { salary: number; surplus: number; emergencyGap: number }) {
  const minimum = Math.round(salary * .25);
  const maximum = Math.round(salary * .30);
  const affordable = Math.max(0, Math.min(maximum, surplus));
  return <section className="diversified-target" aria-labelledby="target-title">
    <h3 id="target-title">A 25–30% investing target</h3>
    <p>For take-home pay of {formatCurrency(salary)}, that is {formatCurrency(minimum)}–{formatCurrency(maximum)} per month. Your current balance after expenses is {formatCurrency(Math.max(0, surplus))}.</p>
    {affordable < minimum ? <p className="cf-notice">Your current balance is below 25% of take-home pay. Review expenses and debt before setting this target. No amount above your balance is suggested.</p> : <p className="cf-help">A monthly illustration of {formatCurrency(affordable)} fits within your entered balance. Choose the amount after reviewing your emergency reserve and debts.</p>}
    {emergencyGap > 0 && <p className="cf-help">Your emergency reserve still needs {formatCurrency(emergencyGap)}. Set aside what it needs before committing the full illustrative amount.</p>}
    <div className="city-price-table"><table><caption>Example diversified mix using {formatCurrency(affordable)} a month</caption><thead><tr><th scope="col">Instrument</th><th scope="col">Indicative risk</th><th scope="col">Share</th><th scope="col">Monthly illustration</th><th scope="col">Tax treatment to check</th></tr></thead><tbody>{mix.map(item => <tr key={item.name}><th scope="row">{item.name}</th><td>{item.risk}</td><td>{item.share}%</td><td>{formatCurrency(Math.round(affordable * item.share / 100))}</td><td>{item.tax}</td></tr>)}</tbody></table></div>
    <p className="cf-help">Potential deductions depend on the tax year, selected tax regime and eligibility. From 1 April 2026, Section 123 of the Income Tax Act, 2025 retains an aggregate ₹1.5 lakh limit for qualifying specified-savings payments, but that deduction is not available in the new tax regime. Earlier years follow the rules for those years. <a href="https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/set-offcarry-forward-losses" target="_blank" rel="noreferrer">See Income Tax Department guidance</a>. This is a planning scenario, not a product recommendation. Match the mix to your goal date, liquidity needs and risk tolerance. Check the current Riskometer for each mutual fund scheme. Term insurance belongs in protection spending, not this investment mix.</p>
    <a href="https://investor.sebi.gov.in/investment_risk_managment.html" target="_blank" rel="noreferrer">SEBI guidance on diversification and investment horizon</a>
  </section>;
}
