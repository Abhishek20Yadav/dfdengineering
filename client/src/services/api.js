// Same function names as the old firebase-service.js, backed by Express + MongoDB
let user = null, listener = () => {}, pending = null;

export async function request(url, method = 'GET', body) {
  const token = localStorage.getItem('token');
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

const toUser = (p) => p && { uid: p.uid, email: p.email, displayName: p.name };
function setUser(p) { user = toUser(p); listener(user); }

export async function initFirebase() {
  if (localStorage.getItem('token')) {
    try { user = toUser(await request('/api/me')); } catch { localStorage.removeItem('token'); }
  }
}
export function subscribeAuth(cb) { listener = cb; cb(user); return () => { listener = () => {}; }; }

export function signInWithGoogle() {
  return new Promise((resolve) => { pending = resolve; window.dispatchEvent(new Event('open-auth')); });
}
export function finishSignIn(data) {
  if (data) { localStorage.setItem('token', data.token); setUser(data.user); }
  pending?.(); pending = null;
}
export async function signOutUser() { localStorage.removeItem('token'); setUser(null); }

export const milestonesArrayToMap = (arr = []) => Object.fromEntries(arr.map((k) => [k, true]));
const toList = (checks) => Object.keys(checks || {}).filter((k) => checks[k] && /^[0-3]-[0-2]$/.test(k));

export async function loadOrCreateUserProfile(u, local) {
  const p = await request('/api/me');
  // first sign-in: carry over progress saved in this browser
  if (p.isNew) {
    return request('/api/me', 'PATCH', {
      year: local?.year || 1, targetRole: local?.targetRole || '', completedMilestones: toList(local?.checks)
    });
  }
  return p;
}
export async function updateUserProfile(uid, { checks, ...rest }) {
  await request('/api/me', 'PATCH', { ...rest, ...(checks && { completedMilestones: toList(checks) }) });
}

const newId = (prefix) => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
async function save(kind, id, data) {
  const safe = id || newId(kind.slice(0, 3));
  await request(`/api/${kind}/${safe}`, 'PUT', data);
  return safe;
}
export const listUserResumes = () => request('/api/resumes');
export const saveUserResume = (uid, id, d) => save('resumes', id, d);
export const deleteUserResume = (uid, id) => request(`/api/resumes/${id}`, 'DELETE');
export const listUserProjects = () => request('/api/projects');
export const saveUserProject = (uid, id, d) => save('projects', id, d);
export const deleteUserProject = (uid, id) => request(`/api/projects/${id}`, 'DELETE');
