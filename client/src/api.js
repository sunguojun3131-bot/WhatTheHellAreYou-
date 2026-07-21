async function request(url, options) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || '请求失败');
  return data;
}

export function fetchQuestions() {
  return request('/api/questions');
}

export function submitAnswers(answers) {
  return request('/api/submit', {
    method: 'POST',
    body: JSON.stringify({ answers }),
  });
}

export function fetchPersonaStats(personaId) {
  return request(`/api/stats/${personaId}`);
}

export function trackShare() {
  return request('/api/share', { method: 'POST', body: '{}' });
}

export function fetchPersona(personaId) {
  return request('/api/personas').then((list) => {
    const p = list.find((x) => x.id === personaId);
    if (!p) throw new Error('未知形象');
    return p;
  });
}
