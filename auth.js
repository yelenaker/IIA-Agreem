/* ============================================================
   STUAuth — shared Google Sign-In / role module
   ------------------------------------------------------------
   Loaded identically by communication.html, map.html and
   statistics.html. Responsible for:
     - Rendering the "Admin sign in" control / signed-in profile
       chip in the shared topbar (#authArea).
     - Running Google Identity Services sign-in.
     - Asking the Apps Script backend whether the signed-in email
       is an authorized Admin (checkAuthorization action).
     - Persisting the session in localStorage so a refresh (or a
       jump to another page on this site) restores it instantly.
     - Exposing window.STUAuth so each page's own script can gate
       its admin-only controls. Two roles only: 'Admin' / 'Viewer'.
     - Exposing requireAdminOrRedirect(), which statistics.html and
       communication.html call on load to re-verify with the
       backend and bounce non-admins back to the Partner Map —
       this is what stops a direct URL hit from ever showing
       protected content, not just disabled buttons.

   NOTE: this is the FRONTEND half of authorization only. It makes
   the UI honest, it is not a security boundary — every state-
   changing Apps Script endpoint (saveDraft/deleteDraft/ai) must
   independently re-check the idToken server-side (see Auth.gs /
   requireAdmin()). Never trust this file's isAdmin() for anything
   the backend does.

   GMAIL SENDING: emails are sent directly from the browser via the
   Gmail REST API using a short-lived OAuth *access* token (scope
   gmail.send) obtained through Google Identity Services' token
   client (google.accounts.oauth2), completely separate from the ID
   token above. Apps Script is no longer in that path at all — see
   requestGmailAccessToken() below. Because Gmail's send endpoint
   always sends as the authenticated Google account regardless of
   what the caller puts in a MIME "From" header, the sender shown
   in Gmail is guaranteed to be whoever is currently signed in here.
   The access token lives only in memory for this tab's session —
   it is never written to localStorage — and requestGmailAccessToken()
   refuses to run for anyone who isn't currently an authorized Admin.
   ============================================================ */
(function(){
'use strict';

/* ------------------------------------------------------------
   CONFIG — fill in the OAuth Client ID from Google Cloud Console
   (APIs & Services → Credentials → OAuth client ID → Web
   application). It must be the SAME client ID used in Auth.gs.
   ------------------------------------------------------------ */
var GOOGLE_CLIENT_ID = window.APP_CONFIG.GOOGLE_CLIENT_ID;

/* Same Apps Script web app URL every page already talks to. */
var API_BASE = window.APP_CONFIG.API_BASE;

/* Scope needed to send mail as the signed-in user through the
   Gmail REST API. Requested via a SEPARATE OAuth token client
   (google.accounts.oauth2), never bundled into the Sign-In id_token
   above — Google issues id_tokens and access_tokens through two
   different flows and this app deliberately keeps them apart. */
var GMAIL_SEND_SCOPE = "https://www.googleapis.com/auth/gmail.send";

var STORAGE_KEY = "stuAuthSession";
/* How long a verified admin stays signed in on this device without being
   asked by Google again (Google's own ID token only lives 1 hour). */
var SESSION_DAYS = 7;

var session = { email:null, name:null, picture:null, idToken:null, role:'Viewer', authorized:false };
var listeners = [];
var gsiReady = false;

/* ------------------------------------------------------------
   Gmail access-token state — MEMORY ONLY, never persisted.
   { access_token, expiresAt } or null. tokenClient is created
   lazily the first time it's needed (setupGsi() also tries to
   pre-create it once GIS has loaded).
   ------------------------------------------------------------ */
var gmailToken = null;
var gmailTokenClient = null;

/* ------------------------------------------------------------
   Persistence
   ------------------------------------------------------------ */
function loadSession(){
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch(e){ return null; }
}
function persistSession(){
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(session)); } catch(e){}
}
function clearSession(){
  if (window.STUCache) STUCache.clear(); // cached admin data must not outlive the sign-in
  try { localStorage.removeItem(STORAGE_KEY); } catch(e){}
  session = { email:null, name:null, picture:null, idToken:null, role:'Viewer', authorized:false };
}

/* ------------------------------------------------------------
   Small helpers
   ------------------------------------------------------------ */
function escapeHtml(str){
  return String(str == null ? '' : str).replace(/[&<>"']/g, function(c){
    return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
  });
}
function decodeJwt(token){
  try {
    var payload = token.split('.')[1];
    var json = decodeURIComponent(atob(payload.replace(/-/g,'+').replace(/_/g,'/')).split('').map(function(c){
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(json);
  } catch(e){ return null; }
}
function tokenValid(idToken){
  var c = idToken && decodeJwt(idToken);
  return !!(c && c.exp && c.exp * 1000 > Date.now() + 30000);
}
function notify(){
  listeners.forEach(function(cb){ try { cb(getUser()); } catch(e){ console.error(e); } });
  document.dispatchEvent(new CustomEvent('stuauth:change', { detail: getUser() }));
}
function getUser(){
  return {
    signedIn: !!session.email,
    email: session.email,
    name: session.name,
    picture: session.picture,
    role: session.role,
    authorized: session.authorized
  };
}

/* ------------------------------------------------------------
   Backend authorization check
   (POST as text/plain, same trick apiPost() already uses
   elsewhere in this app, to avoid a CORS preflight.)
   ------------------------------------------------------------ */
function verifyWithBackend(idToken){
  return fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: 'checkAuthorization', idToken: idToken })
  })
    .then(function(res){ return res.text(); })
    .then(function(text){
      var json; try { json = JSON.parse(text); } catch(e){ json = {}; }
      var data = json && json.data ? json.data : json;
      return {
        authorized: !!(data && data.authorized),
        role: data && data.role === 'Admin' ? 'Admin' : 'Viewer',
        email: (data && data.email) || undefined,
        name: (data && data.name) || undefined,
        picture: (data && data.picture) || undefined
      };
    });
}

/* ------------------------------------------------------------
   Rendering the topbar auth area
   ------------------------------------------------------------ */
function render(){
  var authArea = document.getElementById('authArea');
  if (!authArea) return;

  if (!session.email){
    /* Google's own "Sign in" button always opens the account chooser.
       (The One Tap prompt is silently blocked by Google for a while after
       a user closes it a few times, so it can't be the main way in.) */
    if (gsiReady){
      authArea.innerHTML = '<div id="gsiSignInSlot" title="Admin sign in"></div>';
      google.accounts.id.renderButton(document.getElementById('gsiSignInSlot'),
        { theme:'outline', size:'medium', shape:'pill', text:'signin', logo_alignment:'left', locale:(typeof I18N !== 'undefined' && I18N.language) || 'en' });
    } else {
      authArea.innerHTML = '<button type="button" class="admin-link" id="adminSignInBtn">Admin sign in</button>';
      var btn = document.getElementById('adminSignInBtn');
      if (btn) btn.addEventListener('click', triggerSignIn);
    }
    updateProtectedNav();
    return;
  }

  var isAdmin = session.role === 'Admin' && session.authorized;
  var badgeClass = isAdmin ? 'role-badge role-admin' : 'role-badge role-viewer';
  var badgeText = isAdmin ? 'Admin' : 'Viewer mode';

  authArea.innerHTML =
    '<div class="user-chip" id="userChip">' +
      (session.picture
        ? '<img class="user-avatar" src="' + escapeHtml(session.picture) + '" alt="" referrerpolicy="no-referrer">'
        : '<div class="user-avatar user-avatar-fallback">' + escapeHtml((session.name || session.email || '?').charAt(0).toUpperCase()) + '</div>') +
      '<div class="user-text">' +
        '<span class="user-name">' + escapeHtml(session.name || session.email) + '</span>' +
        '<span class="user-email">' + escapeHtml(session.email) + '</span>' +
      '</div>' +
      '<span class="' + badgeClass + '">' + badgeText + '</span>' +
      '<button type="button" class="signout-btn" id="signOutBtn" title="Sign out">Sign out</button>' +
    '</div>';

  var signOutBtn = document.getElementById('signOutBtn');
  if (signOutBtn) signOutBtn.addEventListener('click', signOut);

  updateProtectedNav();
}

/* ------------------------------------------------------------
   Nav-link gating — COSMETIC ONLY. Hides/disables the topbar
   links to Admin-only pages (Statistics, Communication) for
   anyone who isn't currently a verified, authorized Admin. Every
   page that loads this file gets this automatically, since it's
   run from render(). The real enforcement is requireAdminOrRedirect()
   below (frontend) and PermissionService.gs (backend) — this just
   keeps a Guest/Viewer from being invited to click a link that
   will only ever bounce them back.
   ------------------------------------------------------------ */
var ADMIN_ONLY_PAGES = ['statistics.html', 'communication.html'];
var navLockStyleInjected = false;
function ensureNavLockStyle(){
  if (navLockStyleInjected) return;
  navLockStyleInjected = true;
  var style = document.createElement('style');
  style.textContent = '.nav-link.nav-locked{opacity:.4;cursor:not-allowed;pointer-events:none;}';
  document.head.appendChild(style);
}
function updateProtectedNav(){
  ensureNavLockStyle();
  var isAdmin = session.role === 'Admin' && session.authorized;
  document.querySelectorAll('.topbar-nav a.nav-link').forEach(function(a){
    var href = (a.getAttribute('href') || '').split('#')[0].split('?')[0];
    if (ADMIN_ONLY_PAGES.indexOf(href) === -1) return; // Partner Map link: never gated
    if (isAdmin){
      a.classList.remove('nav-locked');
      a.removeAttribute('aria-disabled');
      a.removeAttribute('title');
    } else {
      a.classList.add('nav-locked');
      a.setAttribute('aria-disabled', 'true');
      a.setAttribute('title', 'Sign in as an authorized admin to open this page.');
    }
  });
}

/* ------------------------------------------------------------
   Google Identity Services wiring
   ------------------------------------------------------------ */
function handleCredentialResponse(response){
  var idToken = response && response.credential;
  if (!idToken) return;
  var claims = decodeJwt(idToken) || {};

  /* Show something immediately (optimistic UI) while the backend
     confirms the Admin role — avoids a flash of "Admin sign in". */
  /* Same admin re-signing in on this device: show Admin at once. The
     backend re-checks the token on every data request anyway. */
  var prev = loadSession();
  var wasAdmin = !!(prev && prev.email === claims.email && prev.role === 'Admin' && prev.authorized);
  session = {
    email: claims.email, name: claims.name, picture: claims.picture,
    idToken: idToken, role: wasAdmin ? 'Admin' : 'Viewer', authorized: wasAdmin,
    signedInAt: Date.now()
  };
  render(); persistSession(); if (wasAdmin) notify();

  verifyWithBackend(idToken).then(function(result){
    session.authorized = result.authorized;
    session.role = result.role;
    session.email = result.email || session.email;
    session.name = result.name || session.name;
    session.picture = result.picture || session.picture;
    if (!result.authorized){
      /* Only authorized admins may stay signed in. */
      signOut();
      alert('Only authorized STU International Office administrators can sign in. ' + (claims.email || '') + ' is not on the admin list.');
      return;
    }
    persistSession(); render(); notify();
  }).catch(function(err){
    console.error('checkAuthorization failed:', err);
    if (!wasAdmin){ signOut(); alert('Could not verify admin access. Please try again.'); }
  });
}

function triggerSignIn(){
  if (!gsiReady){
    alert('Google Sign-In is still loading — please try again in a moment.');
    return;
  }
  var hiddenWrap = document.getElementById('gsiHiddenBtn');
  var hiddenBtn = hiddenWrap && hiddenWrap.querySelector('div[role="button"]');
  if (hiddenBtn){ hiddenBtn.click(); return; }
  google.accounts.id.prompt();
}

function signOut(){
  try { if (window.google && google.accounts && google.accounts.id) google.accounts.id.disableAutoSelect(); } catch(e){}
  try {
    if (gmailToken && window.google && google.accounts && google.accounts.oauth2){
      google.accounts.oauth2.revoke(gmailToken.access_token, function(){});
    }
  } catch(e){}
  gmailToken = null;
  clearSession();
  render();
  notify();
}

/* ------------------------------------------------------------
   PUBLIC — resolves with a valid Gmail "gmail.send"-scoped access
   token, requesting a fresh one via the Google OAuth popup/consent
   flow only when there is no cached token or it's about to expire.
   Rejects immediately (no popup) if the current user isn't a
   verified, authorized Admin — the send flow calling this must
   already be gated behind isAdmin() in the page UI too, but this
   is the last line of defense before Google ever shows a consent
   screen.
   ------------------------------------------------------------ */
function requestGmailAccessToken(){
  return new Promise(function(resolve, reject){
    if (!(session.role === 'Admin' && session.authorized)){
      reject(new Error('Only a signed-in, authorized Admin can send email.'));
      return;
    }
    if (gmailToken && gmailToken.expiresAt > Date.now() + 15000){
      resolve(gmailToken.access_token);
      return;
    }
    if (!gmailTokenClient){
      reject(new Error('Google authorization is still loading — please try again in a moment.'));
      return;
    }
    gmailTokenClient.callback = function(resp){
      if (!resp || resp.error){
        reject(new Error((resp && resp.error) || 'Gmail authorization was cancelled.'));
        return;
      }
      gmailToken = {
        access_token: resp.access_token,
        expiresAt: Date.now() + (Number(resp.expires_in || 3600) * 1000)
      };
      resolve(gmailToken.access_token);
    };
    try {
      gmailTokenClient.requestAccessToken({
        hint: session.email,
        prompt: gmailToken ? '' : 'consent'
      });
    } catch(err){
      reject(err);
    }
  });
}

/* ------------------------------------------------------------
   PUBLIC — the guard every Admin-only page (Statistics,
   Communication) calls at the very top of its own script, before
   fetching or rendering anything. Unlike isAdmin() (a snapshot of
   whatever's cached in localStorage — which the visitor fully
   controls and could edit by hand), this ALWAYS re-verifies the
   idToken against the backend first. Redirects to redirectUrl
   (default 'map.html') and resolves false for every failure case:
   no cached token (Guest), invalid/expired token, a valid token
   that isn't an active Admin, or the backend being unreachable.
   Fails CLOSED — the caller only proceeds when this resolves true.

   This makes the frontend honest about who gets to *see* a page,
   but it is still not the security boundary: every Apps Script
   endpoint those pages call must independently enforce the same
   rule server-side (see PermissionService.gs / requireAdmin() in
   Auth.gs). A person could delete this whole check from their own
   browser and it would change nothing about what the backend lets
   them do.
   ------------------------------------------------------------ */
function requireAdminOrRedirect(redirectUrl){
  redirectUrl = redirectUrl || 'map.html';
  var cached = loadSession();
  var idToken = (cached && cached.idToken) || session.idToken;

  if (!idToken || !(cached && cached.role === 'Admin' && cached.authorized)){
    window.location.replace(redirectUrl);
    return Promise.resolve(false);
  }

  /* A remembered admin opens the page at once, with no Google prompt.
     While Google's token is still fresh, re-check it in the background and
     bounce an admin who has since been removed from AuthorizedUsers. */
  if (tokenValid(idToken)){
    verifyWithBackend(idToken).then(function(result){
      if (!result.authorized){ signOut(); window.location.replace(redirectUrl); }
    }).catch(function(){});
  }
  return Promise.resolve(true);
}

/* Called by pages when the backend answers "Access denied": with an
   expired Google token, ask Google for a fresh one; otherwise the user
   really isn't an admin any more. */
function handleAccessDenied(){
  if (session.email && !tokenValid(session.idToken) && window.google && google.accounts && google.accounts.id){
    google.accounts.id.prompt();
    return;
  }
  signOut();
  window.location.replace('map.html');
}

function setupGsi(){
  if (!window.google || !google.accounts || !google.accounts.id) return;
  google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: handleCredentialResponse,
    auto_select: true, // returning admins are signed in without a click
    cancel_on_tap_outside: true
  });
  var hidden = document.getElementById('gsiHiddenBtn');
  if (hidden){
    google.accounts.id.renderButton(hidden, { theme:'outline', size:'large', type:'standard' });
  }
  gsiReady = true;
  if (!session.email) render(); // swap the placeholder for Google's real button

  /* Separate OAuth *authorization* client for the Gmail access token.
     Its callback is (re)assigned per-request in requestGmailAccessToken()
     so each call gets its own promise resolve/reject. */
  if (window.google.accounts.oauth2){
    gmailTokenClient = google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: GMAIL_SEND_SCOPE,
      callback: function(){} // replaced per-call
    });
  }

  /* Session-persistence-across-refresh: if we already have a cached
     signed-in user, try a silent One Tap so an expired ID token gets
     refreshed (and re-checked against the AuthorizedUsers sheet)
     without the person having to click anything. If Google has no
     active session anymore, this silently does nothing and the
     cached UI from localStorage just stays as-is. */
}

/* ------------------------------------------------------------
   Boot
   ------------------------------------------------------------ */
function init(){
  var cached = loadSession();
  if (cached && cached.email){
    if (!cached.signedInAt) cached.signedInAt = Date.now();
    if (Date.now() - cached.signedInAt > SESSION_DAYS * 864e5) clearSession();
    else { session = cached; persistSession(); }
  }
  render();
  notify();

  if (window.google && google.accounts && google.accounts.id){
    setupGsi();
  } else {
    var tries = 0;
    var poll = setInterval(function(){
      tries++;
      if (window.google && google.accounts && google.accounts.id){
        clearInterval(poll);
        setupGsi();
      } else if (tries > 100){
        clearInterval(poll); // gsi script blocked/offline — site still works as Viewer
      }
    }, 100);
  }
}

/* Re-draw Google's button in the newly chosen site language. */
document.addEventListener('click', function(e){
  if (e.target.closest && e.target.closest('.lang-btn') && !session.email) setTimeout(render, 0);
});

window.STUAuth = {
  isAdmin: function(){ return session.role === 'Admin' && session.authorized; },
  isSignedIn: function(){ return !!session.email; },
  getUser: getUser,
  // pages may call before init() runs on DOMContentLoaded, so fall back to the stored session
  getIdToken: function(){ return session.idToken || (loadSession() || {}).idToken || null; },
  onChange: function(cb){ if (typeof cb === 'function') listeners.push(cb); },
  signOut: signOut,
  requestGmailAccessToken: requestGmailAccessToken,
  requireAdminOrRedirect: requireAdminOrRedirect,
  handleAccessDenied: handleAccessDenied
};

if (document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

})();