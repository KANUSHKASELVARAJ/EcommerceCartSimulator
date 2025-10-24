// api.js - small wrapper used for real backend calls (tracking, products)
const API = {
  base: 'http://localhost:8081/api',
  get: async (url) => {
    try {
      const res = await fetch(`${API.base}${url}`);
      if (!res.ok) return { error: `HTTP ${res.status}` };
      return await res.json();
    } catch (err) {
      console.error('API.get error', err);
      return { error: err.message };
    }
  },
  post: async (url, body) => {
    try {
      const res = await fetch(`${API.base}${url}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!res.ok) return { error: `HTTP ${res.status}` };
      return await res.json();
    } catch (err) {
      console.error('API.post error', err);
      return { error: err.message };
    }
  }
};
