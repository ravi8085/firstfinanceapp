import { useState } from 'react';
import { ShieldCheck, LogIn } from 'lucide-react';
import { authClient } from '@/lib/auth';
import SiteNavigation from '@/components/SiteNavigation';
import InvestmentHorizonGraphic from '@/components/home/InvestmentHorizonGraphic';
import LandingGoals from '@/components/home/LandingGoals';
import FinanceArchitectureVisual from '@/components/home/FinanceArchitectureVisual';

export default function SignInPage({ onDemo, initialError = '' }: { onDemo?: () => void; initialError?: string }) {
  const [selectedGoalName,setSelectedGoalName]=useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(initialError);
  const requireAuth = () => {
    if (!authClient) throw new Error('Sign-in is not available yet. Please try again once the service is connected.');
    return authClient;
  };
  const socialSignIn = async (provider: 'google' | 'azure', providerName: string) => {
    setBusy(true); setMessage('');
    try {
      const client=requireAuth();
      sessionStorage.removeItem('chanakya.welcomeName');
      sessionStorage.setItem('chanakya.voiceWelcome','pending');
      const { error } = await client.auth.signInWithOAuth({ provider, options: { redirectTo: window.location.origin + window.location.pathname, ...(provider === 'azure' ? { scopes: 'email' } : {}) } });
      if (error) throw error;
    } catch (error) { sessionStorage.removeItem('chanakya.voiceWelcome'); sessionStorage.removeItem('chanakya.welcomeName'); setMessage(error instanceof Error ? error.message : `Could not start ${providerName} sign-in.`); }
    finally { setBusy(false); }
  };
  return <div className="welcome-shell landing-reference-shell">
    <SiteNavigation activeHref="/" className="landing-home-header" footer={<a className="sidebar-signin" href="#customer-signin"><LogIn size={17} aria-hidden="true"/><span>Sign in to start</span></a>} />
    <main className="landing-home-main">
      <div className="landing-hero campaign-landing-hero landing-reference-hero">
        <div className="landing-hero-grid" aria-hidden="true" />
        <div className="landing-motto" aria-label="ధనం మూలం ఇదం జగత్ | धन ही इस संसार का आधार है। | Money is the foundation that runs this world"><span lang="te">ధనం మూలం ఇదం జగత్</span><span className="motto-divider" aria-hidden="true">|</span><span lang="hi">धन ही इस संसार का आधार है।</span><span className="motto-divider" aria-hidden="true">|</span><span lang="en">Money is the foundation that runs this world</span></div>
        <div className="landing-intro-copy"><span>CHANAKYA · PERSONAL FINANCE, MADE CLEAR</span><h1>Make every rupee<br/><em>move you forward.</em></h1><p>See your cash flow, compare investment paths, and turn the goals you care about into a plan you can understand.</p></div>
        <LandingGoals onSelect={setSelectedGoalName} onDemo={onDemo} />
      </div>
      <div className="landing-showcase">
    <section className="signin-card" id="customer-signin" tabIndex={-1}><div className="cf-eyebrow">YOUR ACCOUNT</div><h2>Sign in to Chanakya</h2><p>{selectedGoalName ? `Planning for ${selectedGoalName.toLowerCase()}. Sign in to continue.` : 'Sign in to start your personal money plan.'}</p><div className="signin-social-options"><button className="cf-button google-button" disabled={busy} onClick={() => socialSignIn('google', 'Google')}><span className="google-letter">G</span>Continue with Google</button><button className="cf-button google-button microsoft-button" disabled={busy} onClick={() => socialSignIn('azure', 'Microsoft')}><span className="microsoft-logo" aria-hidden="true"><i/><i/><i/><i/></span>Continue with Microsoft</button></div>
    {message && <p className="signin-message" role="status">{message}</p>}<div className="signin-privacy"><ShieldCheck size={18} /><p>Your financial details stay yours.<small>We never ask for your bank password or payment PIN.</small></p></div></section>
      </div>
      <FinanceArchitectureVisual />
      <InvestmentHorizonGraphic />
    </main><footer className="cf-footer"><span>© {new Date().getFullYear()} Chanakya Finance Solutions</span><span>Clarity today. Confidence tomorrow.</span></footer>
  </div>;
}

