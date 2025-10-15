const API_BASE = 'http://localhost:4001/api';

export async function api(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'include',
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API ${method} ${path} failed: ${res.status} ${text}`);
  }
  const ct = res.headers.get('content-type') || '';
  return ct.includes('application/json') ? res.json() : res.text();
}

export const Api = {
  health: () => api('/health'),
  status: () => api('/status'),
  
  // Auth endpoints
  auth: {
    login: (email, password) => api('/auth/login', { method: 'POST', body: { email, password } }),
    register: (userData) => api('/auth/register', { method: 'POST', body: userData }),
    me: (token) => api('/auth/me', { token }),
    updateProfile: (data, token) => api('/auth/profile', { method: 'PUT', body: data, token }),
    logout: (token) => api('/auth/logout', { method: 'POST', token })
  },
  
  // Users endpoints
  users: {
    getAll: (params = {}, token) => api(`/users?${new URLSearchParams(params)}`, { token }),
    getById: (id, token) => api(`/users/${id}`, { token }),
    getLeaderboard: (limit = 10, token) => api(`/users/leaderboard/ais?limit=${limit}`, { token }),
    awardPoints: (id, points, reason, token) => api(`/users/${id}/ais-points`, { method: 'POST', body: { points, reason }, token })
  },
  
  // Events endpoints
  events: {
    getAll: (params = {}) => api(`/events?${new URLSearchParams(params)}`),
    create: (eventData, token) => api('/events', { method: 'POST', body: eventData, token }),
    getById: (id) => api(`/events/${id}`),
    register: (id, token) => api(`/events/${id}/register`, { method: 'POST', token }),
    update: (id, data, token) => api(`/events/${id}`, { method: 'PUT', body: data, token })
  },
  
  // Mentorship endpoints
  mentorship: {
    getAvailable: (params = {}, token) => api(`/mentorship/available?${new URLSearchParams(params)}`, { token }),
    createSlots: (slotData, token) => api('/mentorship/slots', { method: 'POST', body: slotData, token }),
    book: (id, slotIndex, token) => api(`/mentorship/${id}/book`, { method: 'POST', body: { slotIndex }, token }),
    getMy: (role, token) => api(`/mentorship/my?role=${role}`, { token }),
    complete: (id, rating, feedback, token) => api(`/mentorship/${id}/complete`, { method: 'POST', body: { rating, feedback }, token })
  },
  
  // Opportunities endpoints
  opportunities: {
    getAll: (params = {}) => api(`/opportunities?${new URLSearchParams(params)}`),
    create: (oppData, token) => api('/opportunities', { method: 'POST', body: oppData, token }),
    getById: (id) => api(`/opportunities/${id}`),
    apply: (id, token) => api(`/opportunities/${id}/apply`, { method: 'POST', token }),
    verify: (id, proofUrl, token) => api(`/opportunities/${id}/verify`, { method: 'POST', body: { proofUrl }, token }),
    getMyPosted: (token) => api('/opportunities/my/posted', { token }),
    getMyApplications: (token) => api('/opportunities/my/applications', { token })
  },
  
  // Messaging endpoints
  messaging: {
    getConversations: (token) => api('/messaging/conversations', { token }),
    getMessages: (otherUserId, params = {}, token) => api(`/messaging/${otherUserId}?${new URLSearchParams(params)}`, { token }),
    send: (recipientId, content, type, token) => api('/messaging/send', { method: 'POST', body: { recipientId, content, type }, token }),
    flag: (messageId, token) => api(`/messaging/${messageId}/flag`, { method: 'POST', token })
  },
  
  // Notifications
  notify: (channel, payload) => api('/notify', { method: 'POST', body: { channel, payload } })
};
