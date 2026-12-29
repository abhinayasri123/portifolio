const API_BASE = import.meta.env.VITE_API_BASE || ''

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })
  if (!response.ok) {
    let detail = `Request failed (${response.status})`
    try {
      const err = await response.json()
      if (err?.detail) detail = typeof err.detail === 'string' ? err.detail : detail
    } catch {
      // ignore json parse errors
    }
    throw new Error(detail)
  }
  return response.json()
}

export const api = {
  getPortfolio: () => request('/api/portfolio'),
  getStats: () => request('/api/stats'),
  recordVisit: () => request('/api/visit', { method: 'POST' }),
  submitContact: (payload) =>
    request('/api/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  sendChatMessage: (message, sessionId = 'web-session') =>
    request('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ message, session_id: sessionId }),
    }),
  getResumeDownloadUrl: () => `${API_BASE}/api/resume/download`,
}
