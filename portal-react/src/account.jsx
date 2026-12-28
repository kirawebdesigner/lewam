import { useState, useEffect } from 'react';
import { OTPInput } from 'input-otp';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Brand } from './public';

export const local =
  import.meta.env.DEV &&
  ['127.0.0.1', 'localhost'].includes(location.hostname) &&
  new URLSearchParams(location.search).get('api') === 'local';
export async function request(path, data, method = data ? 'POST' : 'GET', key) {
  if (!local) throw Error('Local API mode is off.');
  const r = await fetch('/v1/portal' + path, {
    method,
    credentials: 'same-origin',
    redirect: 'error',
    ...(data
      ? {
          body: JSON.stringify(data),
          headers: {
            'Content-Type': 'application/json',
            ...(key && { 'Idempotency-Key': key }),
          },
        }
      : {}),
  });
  if (r.status === 204) return;
  const result = await r.json().catch(() => null);
  if (r.status === 401 && !path.startsWith('/auth/'))
    window.dispatchEvent(new Event('expired'));
  if (!r.ok || !result)
    throw Error(
      {
        code_invalid_or_expired:
          'Incorrect or expired code. Request another code.',
        account_exists: 'This number already has an account. Sign in instead.',
        rate_limited: 'Too many attempts. Please wait before trying again.',
        role_denied: 'Your role does not allow this action.',
        invalid_request: 'Check your details and try again.',
        scope_denied: 'Your role cannot make billing changes.',
        webhook_encryption_not_configured:
          'Configure the local webhook encryption key first.',
        https_webhook_url_required:
          'Use an HTTPS endpoint without credentials or fragments.',
        request_unresolved:
          'Check the latest payment status before trying again.',
      }[result?.error?.code] ||
        'Local portal unavailable. Check the server and retry.',
    );
  return result;
}
export function empty(name = 'Abeba Studio') {
  return {
    name,
    plans: [],
    customers: [],
    subs: [],
    keys: [],
    profile: null,
    team: [],
    endpoint: '',
  };
}
export async function session(result) {
  const m = result.merchants[0];
  if (!m) throw Error('This account has no active workspace.');
  const path = '/merchants/' + encodeURIComponent(m.id);
  const [profile, keys] = await Promise.all([
    ['owner', 'admin'].includes(m.role)
      ? request(path + '/onboarding')
      : { submission: null },
    request(path + '/api-keys'),
  ]);
  return {
    ...empty(m.business_name),
    path,
    role: m.role,
    profile: profile.submission,
    keys: keys.data,
  };
}
export function Field({ label, ...props }) {
  return (
    <label>
      {label}
      <Input required {...props} />
    </label>
  );
}
export function Account({ page, setAccount, returnTo }) {
  const signup = page === 'signup';
  const [challenge, set] = useState(null),
    [code, change] = useState(''),
    [error, fail] = useState(''),
    [busy, wait] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.currentTarget));
    wait(true);
    fail('');
    try {
      if (!challenge) {
        if (signup && form.business_name.trim().length < 2)
          throw Error('Enter a business name.');
        const result = local
          ? await request(
              '/auth/' + (signup ? 'register' : 'login') + '/code',
              form,
            )
          : { dev_code: '123456' };
        set({ ...result, name: form.business_name });
      } else {
        if (!local && code !== challenge.dev_code)
          throw Error('Enter the six digits shown above.');
        const account = local
          ? await session(
              await request('/auth/verify', {
                challenge_id: challenge.challenge_id,
                code,
              }),
            )
          : empty(challenge.name);
        setAccount(account);
        location.hash = returnTo || (signup ? 'setup' : 'overview');
      }
    } catch (err) {
      fail(err.message);
    } finally {
      wait(false);
    }
  }
  return (
    <main className="auth">
      <Brand />
      <form onSubmit={submit} className="box stack">
        <div className="eyebrow">
          {local ? 'LOCAL API' : 'UI PREVIEW · NO SMS'}
        </div>
        <h1 tabIndex="-1">
          {challenge ? 'Verify phone' : signup ? 'Create workspace' : 'Sign in'}
        </h1>
        {challenge ? (
          <>
            <p>
              {challenge.dev_code
                ? 'Test code · ' + challenge.dev_code
                : 'Enter the code sent to your phone.'}
            </p>
            <OTPInput
              maxLength={6}
              aria-label="Verification code"
              autoFocus
              value={code}
              onChange={change}
              pattern="^[0-9]*$"
              render={({ slots }) => (
                <div className="otp">
                  {slots.map((s, i) => (
                    <span className={s.isActive ? 'active' : ''} key={i}>
                      {s.char}
                    </span>
                  ))}
                </div>
              )}
            />
            <Button disabled={busy || code.length !== 6} type="submit">
              Verify and continue
            </Button>
            <Button
              variant="secondary"
              type="button"
              disabled={busy}
              onClick={() => {
                set(null);
                change('');
                fail('');
              }}
            >
              Change number or resend
            </Button>
          </>
        ) : (
          <>
            {signup && (
              <Field
                name="business_name"
                label="Business name"
                minLength={2}
                maxLength={160}
                defaultValue={local ? '' : 'Abeba Studio'}
              />
            )}
            <Field
              type="tel"
              label="Ethiopian mobile number"
              name="phone"
              pattern="(0|[+]251)[79][0-9]{8}"
              placeholder="+251912345678"
              defaultValue={local ? '' : '+251900000000'}
            />
            {!local && (
              <small>Use sample details. This preview resets on refresh.</small>
            )}
            <Button type="submit" disabled={busy}>
              {busy ? 'Please wait…' : 'Continue'}
            </Button>
            <a className="link" href={signup ? '#login' : '#signup'}>
              {signup ? 'Already registered? Sign in' : 'Create a workspace'}
            </a>
          </>
        )}
        {error && <p role="alert">{error}</p>}
      </form>
      <a href="#home">Back to home</a>
    </main>
  );
}

export function Profile({ a, save }) {
  const [message, set] = useState(''),
    [busy, wait] = useState(false);
  if (a.path && !['owner', 'admin'].includes(a.role))
    return (
      <p role="alert">Only owners and admins can edit business details.</p>
    );
  async function submit(e) {
    e.preventDefault();
    const { name, ...details } = Object.fromEntries(
      new FormData(e.currentTarget),
    );
    if (
      [name, details.legal_name, details.business_type].some(
        (s) => s.trim().length < 2,
      )
    )
      return set('Check the required fields.');
    wait(true);
    try {
      let profile = { ...details, status: 'submitted' };
      if (a.path) {
        await request(a.path, { business_name: name }, 'PATCH');
        save({ name });
        profile = (await request(a.path + '/onboarding', details)).submission;
      }
      save({ name, profile });
      set('Submitted for review. Live access remains disabled.');
    } catch (err) {
      set(err.message);
    } finally {
      wait(false);
    }
  }
  return (
    <form className="box stack" onSubmit={submit}>
      <h2>Business profile</h2>
      <p>Review status · {a.profile?.status || 'Draft'}</p>
      <Field
        label="Display name"
        name="name"
        defaultValue={a.name}
        maxLength={160}
      />
      {[
        ['legal_name', 'Legal business name', 160],
        ['business_type', 'Business type', 80],
        ['business_address', 'Address (optional)', 300],
        ['telebirr_shortcode', 'Telebirr shortcode (optional)', 40],
        ['webhook_url', 'HTTPS webhook URL (optional)', 2048],
      ].map(([key, label, n], i) => (
        <Field
          key={key}
          label={label}
          name={key}
          required={i < 2}
          minLength={i < 2 ? 2 : 0}
          maxLength={n}
          type={i === 4 ? 'url' : 'text'}
          pattern={i === 4 ? 'https://.+' : undefined}
          defaultValue={a.profile?.[key] ?? (i === 0 ? a.name : '')}
        />
      ))}
      <Button type="submit" disabled={busy}>
        Submit for review
      </Button>
      <span role="status">{message}</span>
      <a href="#setup">Return to setup</a>
    </form>
  );
}
export function Keys({ a, save }) {
  const [secret, reveal] = useState(''),
    [message, set] = useState(''),
    [confirm, ask] = useState(null),
    [busy, wait] = useState(false);
  useEffect(() => {
    const hide = () => reveal('');
    window.addEventListener('pagehide', hide);
    return () => window.removeEventListener('pagehide', hide);
  }, []);
  if (a.path && !['owner', 'admin', 'developer'].includes(a.role))
    return <p role="alert">Your role does not allow key management.</p>;
  async function create(e) {
    e.preventDefault();
    const form = e.currentTarget,
      name = form.elements.namedItem('keyName').value.trim();
    if (name.length < 2) return set('Enter a key name.');
    wait(true);
    set('');
    try {
      const id = crypto.randomUUID();
      const { secret, ...key } = a.path
        ? await request(a.path + '/api-keys', { name })
        : {
            secret: 'preview_only_' + id,
            key_prefix: 'preview_' + id.slice(0, 6),
            id,
            name,
          };
      save({ keys: [key, ...a.keys] });
      reveal(secret);
      form.reset();
    } catch (err) {
      set(err.message);
    } finally {
      wait(false);
    }
  }
  async function revoke(id) {
    reveal('');
    wait(true);
    try {
      if (a.path)
        await request(
          a.path + '/api-keys/' + encodeURIComponent(id),
          null,
          'DELETE',
        );
      save({
        keys: a.keys.map((k) => (k.id === id ? { ...k, revoked_at: true } : k)),
      });
      ask(null);
      set('Key revoked.');
    } catch (err) {
      set(err.message);
    } finally {
      wait(false);
    }
  }
  return (
    <section className="box stack">
      <h2>Sandbox keys</h2>
      <p>
        {a.path
          ? 'Keep keys on your server.'
          : 'Preview keys cannot authenticate requests.'}{' '}
        Rotate by creating a replacement before revoking the old key.
      </p>
      {secret ? (
        <>
          <code>{secret}</code>
          <small>Copy now. Leaving this page hides the key.</small>
          <Button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(secret);
                set('Copied.');
              } catch {
                set('Select the key and copy manually.');
              }
            }}
          >
            Copy key
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              reveal('');
              set('');
            }}
          >
            Hide key
          </Button>
        </>
      ) : (
        <form onSubmit={create} className="stack">
          <Field label="Key name" name="keyName" maxLength={80} minLength={2} />
          <Button type="submit" disabled={busy}>
            Create key
          </Button>
        </form>
      )}
      <span role="status">{message}</span>
      {a.keys.map((k) => (
        <div className="split" key={k.id}>
          <b>
            {k.name}
            <small>{k.key_prefix}…</small>
          </b>
          {k.revoked_at ? (
            'Revoked'
          ) : confirm === k.id ? (
            <div className="row">
              <Button disabled={busy} onClick={() => revoke(k.id)}>
                Confirm revoke
              </Button>
              <Button variant="secondary" onClick={() => ask(null)}>
                Cancel
              </Button>
            </div>
          ) : (
            <Button
              variant="secondary"
              disabled={busy}
              onClick={() => ask(k.id)}
            >
              Revoke
            </Button>
          )}
        </div>
      ))}
      <a className="link" href="#docs">
        Read API docs
      </a>
    </section>
  );
}
