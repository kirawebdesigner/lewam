import { useEffect, useState } from 'react';
import {
  Activity, ArrowDownRight, ArrowUpRight, BookOpen01, ChevronDown, Code01,
  CreditCard01, Home01, Menu02, Repeat01, Settings01, Users01, X,
} from '@untitledui/icons';
import { BadgeWithDot } from './components/base/badges/badges';
import { Button } from './components/base/buttons/button';
import { NavItemBase } from './components/application/app-navigation/base-components/nav-item';
import { Button as UIButton } from './components/ui/button';
import { Input as UIInput } from './components/ui/input';
import { Dialog as AriaDialog, Modal as AriaModal, ModalOverlay } from 'react-aria-components';

const navItems = [
  { label: 'Overview', href: '#overview', icon: Home01 },
  { label: 'Subscriptions', href: '#subscriptions', icon: Repeat01, badge: '1,284' },
  { label: 'Customers', href: '#customers', icon: Users01 },
  { label: 'Payments', href: '#payments', icon: CreditCard01 },
];
const integrations = [
  { label: 'API keys', href: '#api-keys', icon: Code01 },
  { label: 'Documentation', href: '../docs.html', icon: BookOpen01 },
];
const entries = [
  { initials: 'AM', name: 'Abel Mekonnen', phone: '+251 91••• 24 08', plan: 'Monthly · ETB 450', due: 'Today', status: 'Paid', amount: 'ETB 450.00', reference: 'sample-pay-2048' },
  { initials: 'HS', name: 'Hana Studio', phone: '+251 92••• 31 07', plan: 'Monthly · ETB 1,200', due: 'Today', status: 'Retrying', amount: 'ETB 1,200.00', reference: 'sample-pay-2047' },
  { initials: 'BT', name: 'Blue Nile Learning', phone: '+251 93••• 46 20', plan: 'Annual · ETB 8,400', due: 'Tomorrow', status: 'Scheduled', amount: 'ETB 8,400.00', reference: 'sample-pay-2046' },
];
const viewNames = { '#overview': 'Overview', '#subscriptions': 'Subscriptions', '#customers': 'Customers', '#payments': 'Payments', '#api-keys': 'API keys' };
const chartPeriods = {
  '7 days': { total: 'ETB 128,450', comparison: 'compared to the previous 7 days', points: '0,96 58,83 116,88 174,53 232,64 290,40 348,51 406,25 464,42 522,19 580,31 638,9', labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
  '30 days': { total: 'ETB 482,650', comparison: 'this month · sample data', points: '0,103 58,92 116,95 174,72 232,81 290,61 348,68 406,47 464,54 522,33 580,39 638,14', labels: ['1', '5', '10', '15', '20', '25', '30'] },
  '90 days': { total: 'ETB 1,284,300', comparison: 'this quarter · sample data', points: '0,108 58,101 116,89 174,92 232,69 290,76 348,57 406,64 464,43 522,47 580,29 638,11', labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'] },
};

async function portalRequest(path, options = {}) {
  const response = await fetch(`/v1/portal${path}`, {
    credentials: 'same-origin',
    ...options,
    headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers },
  });
  const body = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    const messages = {
      session_required: 'Sign in again to manage merchant keys.',
      code_invalid_or_expired: 'That code is incorrect or expired. Request a new one.',
      account_exists: 'This phone already has an account. Sign in without a business name.',
      rate_limited: 'Too many attempts. Wait a little before trying again.',
      merchant_missing: 'This merchant workspace is unavailable to your account.',
      role_denied: 'Your workspace role cannot manage API keys.',
    };
    throw new Error(messages[body?.error?.code] || 'The local merchant API is unavailable. Check that the backend is running in local portal mode.');
  }
  return body;
}

function NavigationItems({ items, active, onNavigate, closeMenu }) {
  return items.map((item) => (
    <li key={item.label} className="py-px">
      <NavItemBase type="link" href={item.href} icon={item.icon} badge={item.badge}
        current={active === item.href} onClick={() => { onNavigate(item.href); closeMenu(); }}>
        {item.label}
      </NavItemBase>
    </li>
  ));
}

function Sidebar({ active, mobileOpen, closeMenu, onNavigate, onDialog, merchant, user }) {
  return <>
    {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={closeMenu} />}
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`} aria-label="Workspace navigation">
      <a className="brand" href="#overview" aria-label="LEWAM workspace" onClick={() => { onNavigate('#overview'); closeMenu(); }}>
        <span className="brand-mark">ል</span><span className="brand-word">LEWAM<small>ልዋም</small></span>
      </a>
      <div className="workspace-wrap">
        <button className="workspace-switcher" type="button" onClick={() => onDialog('workspace')}>
          <span className="workspace-avatar">L</span><span className="workspace-copy"><strong>{merchant?.business_name || 'LEWAM preview'}</strong><small>{merchant ? 'Local sandbox' : 'Sample workspace'}</small></span><ChevronDown aria-hidden="true" />
        </button>
      </div>
      <nav className="sidebar-nav" aria-label="Main">
        <p className="nav-label">WORKSPACE</p><ul><NavigationItems items={navItems} active={active} onNavigate={onNavigate} closeMenu={closeMenu} /></ul>
        <p className="nav-label nav-label-spaced">DEVELOPER</p><ul><NavigationItems items={integrations} active={active} onNavigate={onNavigate} closeMenu={closeMenu} /></ul>
      </nav>
      <div className="sidebar-foot">
        <a className="support-card" href="../docs.html#security"><span className="support-icon"><Activity /></span><span><strong>Need a hand?</strong><small>Integration support</small></span><ArrowUpRight /></a>
        <div className="profile"><span className="profile-avatar">{user ? user.phone.slice(-2) : 'L'}</span><span><strong>{user?.phone || 'Guest preview'}</strong><small>{merchant?.role || 'Sample data'}</small></span><button className="icon-button" aria-label="Workspace settings" onClick={() => onDialog('settings')}><Settings01 /></button></div>
      </div>
    </aside>
  </>;
}

function Metric({ label, value, change, positive = true }) {
  return <article className="metric-card"><div className="metric-top"><span>{label}</span></div><div className="metric-value">{value}</div>
    <div className={`metric-change ${positive ? 'is-positive' : 'is-neutral'}`}>{positive ? <ArrowUpRight aria-hidden="true" /> : <ArrowDownRight aria-hidden="true" />}<strong>{change}</strong><span>vs last month · sample</span></div>
  </article>;
}

function CollectionChart({ period }) {
  const { points, labels } = chartPeriods[period];
  return <div className="chart-wrap" aria-label={`Illustrative ${period} collections chart`}>
    <div className="chart-grid"><i /><i /><i /><i /></div>
    <svg viewBox="0 0 638 120" role="img" aria-label={`Sample collections trend over ${period}`}>
      <polyline points={points} fill="none" stroke="#43815b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div className="chart-days">{labels.map((label) => <span key={label}>{label}</span>)}</div>
  </div>;
}

function StatusBadge({ status }) {
  const color = status === 'Paid' || status === 'Succeeded' ? 'success' : status === 'Retrying' || status === 'Failed' ? 'warning' : 'gray';
  return <BadgeWithDot color={color} size="sm">{status}</BadgeWithDot>;
}

function ActivityTable({ mode, onDetails }) {
  const isPayments = mode === 'payments';
  return <div className="table-scroll"><table>
    <thead><tr>{(isPayments ? ['Reference', 'Customer', 'Amount', 'Date', 'Status'] : ['Customer', 'Plan', 'Next renewal', 'Status', '']).map((heading) => <th key={heading}>{heading}</th>)}</tr></thead>
    <tbody>{entries.map((entry) => <tr key={entry.phone}>
      {isPayments ? <><td><code>{entry.reference}</code></td><td>{entry.name}</td><td>{entry.amount}</td><td>{entry.due}</td><td><StatusBadge status={entry.status === 'Paid' ? 'Succeeded' : entry.status === 'Retrying' ? 'Failed' : 'Scheduled'} /></td></>
        : <><td><div className="customer-cell"><span className="customer-avatar">{entry.initials}</span><span><strong>{entry.name}</strong><small>{entry.phone}</small></span></div></td><td>{entry.plan}</td><td>{entry.due}</td><td><StatusBadge status={entry.status} /></td><td><button className="row-menu" aria-label={`View sample details for ${entry.name}`} onClick={() => onDetails(entry)}>···</button></td></>}
    </tr>)}</tbody>
  </table></div>;
}

function InfoModal({ type, item, onClose }) {
  if (!type) return null;
  const content = {
    workspace: { title: 'Sandbox workspace', body: 'This local preview supports one merchant workspace per phone account. Team invites and workspace switching are not implemented yet.' },
    settings: { title: 'Workspace settings', body: 'Account settings will be available after merchant sign-in is implemented. This preview does not save account changes.' },
    keys: { title: 'Live access is unavailable', body: 'Merchant keys currently access local sandbox catalog and customer routes only. Live credentials require complete tenant-scoped billing, provider authorization, production onboarding and security review.' },
  }[type];
  const title = type === 'details' ? item.name : content.title;
  const body = type === 'details' ? `${item.plan}. Next renewal: ${item.due}. This is synthetic sample data; no customer record exists in the billing API.` : content.body;
  return <ModalOverlay className="modal-backdrop" isOpen={Boolean(type)} isDismissable onOpenChange={(isOpen) => { if (!isOpen) onClose(); }}>
    <AriaModal className="modal-positioner"><AriaDialog className="modal" aria-labelledby="modal-title">
      <button className="modal-close icon-button" aria-label="Close dialog" onClick={onClose}><X /></button>
      <h2 id="modal-title">{title}</h2><p>{body}</p>
      {type === 'details' && <dl className="detail-list"><div><dt>Telebirr phone</dt><dd>{item.phone}</dd></div><div><dt>Status</dt><dd>{item.status}</dd></div><div><dt>Amount</dt><dd>{item.amount}</dd></div></dl>}
      {type === 'keys' && <Button color="secondary" size="sm" href="../docs.html">Read integration docs</Button>}
      <div className="modal-actions"><Button color="secondary" size="sm" onPress={onClose}>Close</Button></div>
    </AriaDialog></AriaModal>
  </ModalOverlay>;
}

export default function OwnerPreview() {
  const [active, setActive] = useState(window.location.hash && viewNames[window.location.hash] ? window.location.hash : '#overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [period, setPeriod] = useState('7 days');
  const [dialog, setDialog] = useState(null);
  const [portalSession, setPortalSession] = useState(null);
  const [portalLoading, setPortalLoading] = useState(true);
  const [portalBusy, setPortalBusy] = useState(false);
  const [portalMessage, setPortalMessage] = useState('');
  const [portalError, setPortalError] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [profileName, setProfileName] = useState('');
  const [challenge, setChallenge] = useState(null);
  const [otpCode, setOtpCode] = useState('');
  const [keys, setKeys] = useState([]);
  const [keyName, setKeyName] = useState('');
  const [newSecret, setNewSecret] = useState('');
  const [secretCopied, setSecretCopied] = useState(false);
  const [onboarding, setOnboarding] = useState(null);
  const [onboardingLoading, setOnboardingLoading] = useState(false);
  const [onboardingForm, setOnboardingForm] = useState({ legal_name: '', business_type: '', business_address: '', telebirr_shortcode: '', webhook_url: '' });
  const closeMenu = () => setMobileOpen(false);
  const navigate = (href) => {
    setActive(href);
    if (href.startsWith('#')) window.history.replaceState(null, '', href);
  };

  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    portalRequest('/session').then(setPortalSession).catch((error) => {
      if (!error.message.startsWith('Sign in again')) setPortalError(error.message);
      setPortalSession(null);
    }).finally(() => setPortalLoading(false));
  }, []);

  const merchant = portalSession?.merchants?.[0];
  useEffect(() => {
    if (!merchant) { setKeys([]); setOnboarding(null); setOnboardingLoading(false); return; }
    setKeys([]); setOnboarding(null); setOnboardingLoading(true);
    Promise.all([
      portalRequest(`/merchants/${encodeURIComponent(merchant.id)}/api-keys`),
      portalRequest(`/merchants/${encodeURIComponent(merchant.id)}/onboarding`),
      portalRequest(`/merchants/${encodeURIComponent(merchant.id)}`),
    ]).then(([keyResult, onboardingResult, profileResult]) => {
      setKeys(keyResult.data);
      setOnboarding(onboardingResult.submission);
      setProfileName(profileResult.business_name);
    })
      .catch((error) => setPortalError(error.message))
      .finally(() => setOnboardingLoading(false));
  }, [merchant?.id]);

  const sendPortalCode = async (event) => {
    event.preventDefault(); setPortalBusy(true); setPortalError(''); setPortalMessage('');
    try {
      const signup = businessName.trim().length > 0;
      const result = await portalRequest(signup ? '/auth/register/code' : '/auth/login/code', {
        method: 'POST', body: JSON.stringify(signup ? { phone, business_name: businessName } : { phone }),
      });
      setChallenge(result.challenge_id);
      setOtpCode(result.dev_code || '');
      setPortalMessage(result.dev_code ? 'Local test code ready. SMS delivery is not configured.' : 'Verification code requested. Check your phone.');
    } catch (error) { setPortalError(error.message); }
    finally { setPortalBusy(false); }
  };

  const verifyPortalCode = async (event) => {
    event.preventDefault(); setPortalBusy(true); setPortalError('');
    try {
      const result = await portalRequest('/auth/verify', {
        method: 'POST', body: JSON.stringify({ challenge_id: challenge, code: otpCode }),
      });
      setPortalSession(result); setChallenge(null); setOtpCode(''); setBusinessName('');
      setPortalMessage('Signed in. Your sandbox workspace is ready.');
    } catch (error) { setPortalError(error.message); }
    finally { setPortalBusy(false); }
  };

  const createMerchantKey = async (event) => {
    event.preventDefault(); if (!merchant) return;
    setPortalBusy(true); setPortalError(''); setPortalMessage('');
    try {
      const result = await portalRequest(`/merchants/${encodeURIComponent(merchant.id)}/api-keys`, {
        method: 'POST', body: JSON.stringify({ name: keyName }),
      });
      setNewSecret(result.secret); setKeyName(''); setPortalMessage('Copy this key now. It will not be shown again.');
      const listed = await portalRequest(`/merchants/${encodeURIComponent(merchant.id)}/api-keys`);
      setKeys(listed.data);
    } catch (error) { setPortalError(error.message); }
    finally { setPortalBusy(false); }
  };

  const revokeMerchantKey = async (keyId) => {
    if (!merchant) return;
    setPortalBusy(true); setPortalError('');
    try {
      await portalRequest(`/merchants/${encodeURIComponent(merchant.id)}/api-keys/${encodeURIComponent(keyId)}`, { method: 'DELETE' });
      setKeys((current) => current.map((key) => key.id === keyId ? { ...key, revoked_at: new Date().toISOString() } : key));
      setPortalMessage('Sandbox key revoked.');
    } catch (error) { setPortalError(error.message); }
    finally { setPortalBusy(false); }
  };

  const submitOnboarding = async (event) => {
    event.preventDefault(); if (!merchant) return;
    setPortalBusy(true); setPortalError(''); setPortalMessage('');
    try {
      const result = await portalRequest(`/merchants/${encodeURIComponent(merchant.id)}/onboarding`, {
        method: 'POST', body: JSON.stringify(onboardingForm),
      });
      setOnboarding(result.submission);
      setPortalMessage('Business details submitted for review. Live access remains disabled.');
    } catch (error) { setPortalError(error.message); }
    finally { setPortalBusy(false); }
  };

  const saveMerchantProfile = async (event) => {
    event.preventDefault(); if (!merchant) return;
    setPortalBusy(true); setPortalError(''); setPortalMessage('');
    try {
      const result = await portalRequest(`/merchants/${encodeURIComponent(merchant.id)}`, {
        method: 'PATCH', body: JSON.stringify({ business_name: profileName }),
      });
      setPortalSession((current) => ({ ...current, merchants: current.merchants.map((item) => item.id === merchant.id ? { ...item, business_name: result.business_name } : item) }));
      setPortalMessage('Business profile saved.');
    } catch (error) { setPortalError(error.message); }
    finally { setPortalBusy(false); }
  };

  const logoutPortal = async () => {
    setPortalBusy(true); setPortalError('');
    try { await portalRequest('/auth/logout', { method: 'POST' }); setPortalSession(null); setKeys([]); setOnboarding(null); setNewSecret(''); setPortalMessage('Signed out.'); }
    catch (error) { setPortalError(error.message); }
    finally { setPortalBusy(false); }
  };

  const copyMerchantKey = async () => {
    try { await navigator.clipboard.writeText(newSecret); setSecretCopied(true); setPortalMessage('Key copied. Store it in your server-side secret manager.'); window.setTimeout(() => setSecretCopied(false), 2200); }
    catch { setPortalError('Clipboard access was blocked. Select and copy the one-time key above.'); }
  };

  const section = active === '#subscriptions' ? 'subscriptions' : active === '#customers' ? 'customers' : active === '#payments' ? 'payments' : active === '#api-keys' ? 'api-keys' : 'overview';
  const title = viewNames[active] || 'Overview';
  return <div className="app-shell">
    <Sidebar active={active} mobileOpen={mobileOpen} closeMenu={closeMenu} onNavigate={navigate} onDialog={(type) => setDialog({ type })} merchant={merchant} user={portalSession?.user} />
    <div className="app-main" id="overview">
      <header className="mobile-header"><a className="brand" href="#overview" onClick={() => navigate('#overview')}><span className="brand-mark">ል</span><span className="brand-word">LEWAM</span></a>
        <button className="mobile-menu" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}><Menu02 /></button>
      </header>
      <main className="page-content">
        <div className="page-title-row"><div><p className="breadcrumb">Workspace <span>/</span> {title}</p><h1>{title}</h1><p className="page-subtitle">{section === 'overview' ? 'Recurring billing at a glance.' : section === 'api-keys' ? 'Manage the credentials used by your integration.' : `Review ${title.toLowerCase()} in this sample workspace.`}</p></div>
          <div className="title-actions"><Button color="secondary" size="sm" iconLeading={Code01} href="../docs.html">View API docs</Button><Button color="primary" size="sm" className="portal-action" iconTrailing={ArrowUpRight} href="../index.html#enroll">Explore sandbox</Button></div>
        </div>
        <div className="preview-banner" role="note"><span className="preview-dot" /><span><strong>Local product preview</strong> · Billing activity is sample data. Merchant sign-in and sandbox keys use the local backend only; live payments are unavailable.</span></div>

        {section === 'overview' && <>
          <section className="mandate-flow" aria-label="How recurring billing works">
            <div className="flow-intro"><span className="flow-mark">ል</span><div><h2>One mandate. Every renewal.</h2><p>Built around the way Telebirr customers already pay.</p></div></div>
            <ol><li><span>Customer approves</span><strong>Once in Telebirr</strong></li><li><span>LEWAM renews</span><strong>On the billing date</strong></li><li><span>Wallet needs a top-up?</span><strong>Retry at +1, +3, +7 days</strong></li></ol>
          </section>
          <section className="metrics-grid" aria-label="Billing metrics"><Metric label="Collected this month" value="ETB 482,650" change="12.8%" /><Metric label="Active subscriptions" value="1,284" change="8.2%" /><Metric label="Successful renewals" value="96.8%" change="2.4%" /><Metric label="Needs attention" value="18" change="4.1%" positive={false} /></section>
          <section className="dashboard-grid" aria-label="Collections and upcoming renewals">
            <article className="panel collections-panel"><div className="panel-header"><div><h2>Collections</h2><p>Illustrative recurring payment totals</p></div>
              <label className="visually-hidden" htmlFor="collection-period">Collections period</label><select id="collection-period" className="period-select" value={period} onChange={(event) => setPeriod(event.target.value)}>{Object.keys(chartPeriods).map((value) => <option key={value}>{value}</option>)}</select></div>
              <div className="collection-total"><strong>{chartPeriods[period].total}</strong><span>{chartPeriods[period].comparison}</span></div><CollectionChart period={period} />
            </article>
            <article className="panel renewals-panel"><div className="panel-header"><div><h2>Renewals</h2><p>Next 7 days · sample</p></div><button type="button" onClick={() => navigate('#subscriptions')} className="text-link">View schedule <ArrowUpRight /></button></div>
              <div className="renewal-count"><strong>84</strong><span>scheduled renewals</span></div><div className="renewal-track" role="img" aria-label="78 expected success, 6 may need retry"><span /></div>
              <div className="renewal-legend"><span><i className="legend-success" />Expected success <strong>78</strong></span><span><i className="legend-retry" />May need retry <strong>6</strong></span></div>
              <div className="renewal-note"><span className="note-icon">↻</span><span>Failed payments follow the recovery schedule: <strong>+1, +3, then +7 days.</strong></span></div>
            </article>
          </section>
          <section className="panel subscriptions-panel"><div className="panel-header"><div><h2>Upcoming renewals</h2><p>Recent subscription activity · sample</p></div><Button color="secondary" size="sm" iconTrailing={ArrowUpRight} href="../index.html#enroll">Open simulation</Button></div>
            <ActivityTable mode="subscriptions" onDetails={(item) => setDialog({ type: 'details', item })} /><div className="table-footer"><span>Showing 3 sample subscriptions</span><button type="button" className="text-link" onClick={() => navigate('#subscriptions')}>View subscriptions <ArrowUpRight /></button></div>
          </section>
        </>}

        {section === 'subscriptions' && <section className="panel subscriptions-panel view-panel"><div className="panel-header"><div><h2>Upcoming renewals</h2><p>Three sample subscription records</p></div><Button color="secondary" size="sm" iconTrailing={ArrowUpRight} href="../index.html#enroll">Open simulation</Button></div><ActivityTable mode="subscriptions" onDetails={(item) => setDialog({ type: 'details', item })} /></section>}
        {section === 'customers' && <section className="panel subscriptions-panel view-panel"><div className="panel-header"><div><h2>Sample customers</h2><p>Synthetic records for preview only</p></div></div><ActivityTable mode="subscriptions" onDetails={(item) => setDialog({ type: 'details', item })} /></section>}
        {section === 'payments' && <section className="panel subscriptions-panel view-panel"><div className="panel-header"><div><h2>Recent payment attempts</h2><p>Illustrative outcomes · no real charges</p></div></div><ActivityTable mode="payments" onDetails={(item) => setDialog({ type: 'details', item })} /></section>}
        {section === 'api-keys' && <div className="api-content view-panel">
          <section className="panel keys-panel"><div className="keys-copy"><p className="section-kicker">Merchant sandbox credentials</p><h2>Create a private integration key</h2><p>Each key belongs to this merchant. It is shown once, stored as a hash, and can be revoked below.</p></div>
            <div className="demo-key"><div><span>Current prototype scope</span><span className="key-safety">Sandbox · simulated billing + webhooks</span></div><code>/v1/merchant · catalog · subscriptions · events</code></div>
          </section>
          <section className="panel merchant-access" aria-labelledby="merchant-access-title">
            <div className="merchant-access-heading"><div><p className="section-kicker">Local account preview</p><h2 id="merchant-access-title">Your merchant sandbox</h2><p>Your sandbox keys authenticate tenant-scoped catalog and customer requests in this local prototype.</p></div>
              {merchant && <button className="copy-key" type="button" disabled={portalBusy} onClick={logoutPortal}>Sign out</button>}
            </div>
            {portalLoading ? <p className="portal-state">Checking your local session…</p> : merchant ? <>
              <div className="merchant-identity"><strong>{merchant.business_name}</strong><span>{portalSession.user.phone} · {merchant.role}</span></div>
              <form className="merchant-profile-form" onSubmit={saveMerchantProfile}><label htmlFor="profile-business-name">Workspace name</label><div><UIInput id="profile-business-name" minLength={2} maxLength={160} required value={profileName} onChange={(event) => setProfileName(event.target.value)} /><UIButton type="submit" variant="secondary" disabled={portalBusy}>Save profile</UIButton></div></form>
              {newSecret && <div className="one-time-secret" role="status"><div><strong>Copy this key now</strong><span>It is shown once and stays in this browser tab only.</span></div><code>{newSecret}</code><button className="copy-key" type="button" onClick={copyMerchantKey}>{secretCopied ? 'Copied' : 'Copy key'}</button></div>}
              <form className="key-create-form" onSubmit={createMerchantKey}><label htmlFor="merchant-key-name">New sandbox key name</label><div><UIInput id="merchant-key-name" value={keyName} maxLength={80} minLength={2} required placeholder="Production server" onChange={(event) => setKeyName(event.target.value)} /><UIButton type="submit" disabled={portalBusy}>{portalBusy ? 'Working…' : 'Create sandbox key'}</UIButton></div></form>
              <ul className="merchant-key-list" aria-label="Merchant sandbox keys">{keys.map((key) => <li key={key.id}><span><strong>{key.name}</strong><small><code>{key.key_prefix}…</code> · {key.environment}{key.revoked_at ? ' · Revoked' : ''}</small></span>{!key.revoked_at && <button className="copy-key" type="button" disabled={portalBusy} onClick={() => revokeMerchantKey(key.id)}>Revoke</button>}</li>)}</ul>
            </> : challenge ? <form className="portal-auth-form" onSubmit={verifyPortalCode}><p>Enter the six-digit code to {businessName ? 'create your account' : 'sign in'}.</p><label htmlFor="portal-otp">Verification code</label><UIInput id="portal-otp" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" minLength={6} maxLength={6} required value={otpCode} onChange={(event) => setOtpCode(event.target.value)} /><div><UIButton type="button" variant="secondary" disabled={portalBusy} onClick={() => { setChallenge(null); setOtpCode(''); }}>Back</UIButton><UIButton type="submit" disabled={portalBusy}>{portalBusy ? 'Verifying…' : 'Verify phone'}</UIButton></div></form> : <form className="portal-auth-form" onSubmit={sendPortalCode}><p>Use your Telebirr phone number. Leave business name blank to sign in.</p><label htmlFor="portal-phone">Phone number</label><UIInput id="portal-phone" autoComplete="tel" inputMode="tel" required value={phone} placeholder="0911 000 000" onChange={(event) => setPhone(event.target.value)} /><label htmlFor="portal-business-name">Business name <span>(new account only)</span></label><UIInput id="portal-business-name" autoComplete="organization" maxLength={160} value={businessName} placeholder="Your business" onChange={(event) => setBusinessName(event.target.value)} /><UIButton type="submit" disabled={portalBusy}>{portalBusy ? 'Requesting…' : businessName.trim() ? 'Create account' : 'Send sign-in code'}</UIButton></form>}
            {portalError && <p className="portal-error" role="alert">{portalError}</p>}{portalMessage && <p className="portal-message" role="status">{portalMessage}</p>}
          </section>
          {merchant && <section className="panel onboarding-panel" aria-labelledby="onboarding-title">
            <div className="merchant-access-heading"><div><p className="section-kicker">Live access review</p><h2 id="onboarding-title">Business verification</h2><p>Submit business and Telebirr shortcode details for operator review. Submission does not enable live payments.</p></div></div>
            {onboardingLoading ? <p className="portal-state">Loading business review status…</p> : <>
            {onboarding && <div className="onboarding-status"><span>Review status</span><strong>{onboarding.status.replaceAll('_', ' ')}</strong><small>Submitted {new Date(onboarding.created_at).toLocaleDateString()}</small></div>}
            {(!onboarding || onboarding.status === 'rejected' || onboarding.status === 'draft') && <form className="onboarding-form" onSubmit={submitOnboarding}>
              <label htmlFor="legal-name">Legal business name</label><UIInput id="legal-name" required minLength={2} maxLength={160} value={onboardingForm.legal_name} onChange={(event) => setOnboardingForm({ ...onboardingForm, legal_name: event.target.value })} />
              <label htmlFor="business-type">Business type</label><UIInput id="business-type" required minLength={2} maxLength={80} placeholder="Retail, education, software…" value={onboardingForm.business_type} onChange={(event) => setOnboardingForm({ ...onboardingForm, business_type: event.target.value })} />
              <label htmlFor="business-address">Business address <span>(optional)</span></label><UIInput id="business-address" maxLength={300} value={onboardingForm.business_address} onChange={(event) => setOnboardingForm({ ...onboardingForm, business_address: event.target.value })} />
              <label htmlFor="telebirr-shortcode">Telebirr merchant shortcode <span>(optional)</span></label><UIInput id="telebirr-shortcode" maxLength={40} value={onboardingForm.telebirr_shortcode} onChange={(event) => setOnboardingForm({ ...onboardingForm, telebirr_shortcode: event.target.value })} />
              <label htmlFor="webhook-url">Webhook URL <span>(HTTPS only, optional)</span></label><UIInput id="webhook-url" type="url" placeholder="https://merchant.example/webhooks/lewam" value={onboardingForm.webhook_url} onChange={(event) => setOnboardingForm({ ...onboardingForm, webhook_url: event.target.value })} />
              <UIButton type="submit" disabled={portalBusy}>{portalBusy ? 'Submitting…' : onboarding?.status === 'rejected' ? 'Resubmit for review' : 'Submit for review'}</UIButton>
            </form>}
            </>}
          </section>}
          <section className="panel integration-panel"><div className="integration-heading"><div><h2>Make your first server request</h2><p>Keep the key on your server. Never put it in browser JavaScript.</p></div><a className="text-link" href="../docs.html#subscription">Full API guide <ArrowUpRight /></a></div>
            <div className="endpoint-row"><span>API BASE</span><code>Use the API host supplied for your environment</code></div>
            <div className="code-example"><div><span>POST</span><code>/v1/merchant/products</code></div><pre>{`curl -X POST "$LEWAM_API_BASE/v1/merchant/products" \\
  -H 'Content-Type: application/json' \\
  -H "Authorization: Bearer $LEWAM_SANDBOX_KEY" \\
  -H 'Idempotency-Key: monthly-access-product-01' \\
  -d '{"name":"Monthly access","description":"Example catalog item"}'`}</pre></div>
          </section>
          <div className="api-note"><strong>Prototype scope</strong><span>Merchant keys support tenant-scoped catalog, customers, simulated subscriptions, renewals, Telebirr Notify reconciliation and signed merchant event delivery in this local preview. Live debits and hosted SMS are not enabled.</span><Button color="tertiary" size="sm" onPress={() => setDialog({ type: 'keys' })}>About live access <ArrowUpRight /></Button></div>
        </div>}
        <footer className="page-footer"><span>LEWAM · ልዋም</span><span>Built for recurring ETB payments</span></footer>
      </main>
    </div>
    <InfoModal type={dialog?.type} item={dialog?.item} onClose={() => setDialog(null)} />
  </div>;
}
