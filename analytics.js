// ===================================================================
// ServiceNetZero — Analytics Shell
// -------------------------------------------------------------------
// Captures marketing + demo events to localStorage (always) and to a
// backend endpoint (if reachable). To wire up your zo.computer backend:
//   1. Deploy an endpoint that accepts POST { event, props, session, ts }
//   2. Set window.SNZ_BACKEND = 'https://your-zo-url.com/api/events'
//      (in a <script> tag BEFORE analytics.js) — or set it via the
//      Dashboard Settings panel (stored in localStorage).
//   3. Events queued while offline will automatically flush once the
//      endpoint responds 200.
// -------------------------------------------------------------------
// No PII is sent unless the user explicitly provides email. No cookies.
// ===================================================================

(function () {
  const LS_KEY   = 'snz_events_v1';
  const SESS_KEY = 'snz_session_v1';
  const SET_KEY  = 'snz_backend_url_v1';

  // --- session id (per tab, persisted) -----------------------------
  let session = sessionStorage.getItem(SESS_KEY);
  if (!session) {
    session = 's_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
    sessionStorage.setItem(SESS_KEY, session);
  }

  // --- backend url override from localStorage or window global -----
  function backendUrl() {
    return localStorage.getItem(SET_KEY) || window.SNZ_BACKEND || null;
  }

  function loadAll() {
    try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]'); }
    catch { return []; }
  }
  function saveAll(arr) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(arr.slice(-2000))); }
    catch {}
  }

  async function flushPending() {
    const url = backendUrl();
    if (!url) return;
    const all = loadAll();
    const pending = all.filter(e => !e.sent);
    if (!pending.length) return;
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ batch: pending })
      });
      if (res.ok) {
        const updated = all.map(e => e.sent ? e : { ...e, sent: true });
        saveAll(updated);
      }
    } catch (e) {
      /* silent — keeps queued for next flush */
    }
  }

  /**
   * Track a marketing / demo event.
   * @param {string} event  e.g. 'demo.start', 'lead.email_submit', 'carbon.report_generated'
   * @param {object} props  arbitrary payload (don't include PII unless explicit)
   */
  function track(event, props) {
    const row = {
      id: 'e_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
      event,
      props: props || {},
      session,
      ts: Date.now(),
      url: location.pathname,
      ref: document.referrer || null,
      sent: false
    };
    const all = loadAll();
    all.push(row);
    saveAll(all);
    flushPending();
    return row;
  }

  function identify(email, props) {
    // separate row so the dashboard can link anonymous sessions to a lead
    return track('identify', { email, ...(props || {}) });
  }

  // try to flush on load + periodically + on visibility change
  flushPending();
  setInterval(flushPending, 30_000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') flushPending();
  });

  // expose
  window.SNZAnalytics = {
    track, identify, flush: flushPending,
    session,
    setBackendUrl(url) {
      if (url) localStorage.setItem(SET_KEY, url);
      else localStorage.removeItem(SET_KEY);
    },
    getBackendUrl: backendUrl,
    _all: loadAll,
    _clear() { localStorage.removeItem(LS_KEY); }
  };

  // auto-capture page view
  track('page.view', { title: document.title });
})();
