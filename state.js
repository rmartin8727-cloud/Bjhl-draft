
const { getStore } = require('@netlify/blobs');

exports.handler = async (event, context) => {
  const store = getStore('bjhl');
  if (event.httpMethod === 'GET') {
    const data = await store.get('state', { type: 'json' });
    return { statusCode: 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(data || { data: [], pointer: 0 }) };
  }
  if (event.httpMethod === 'POST') {
    try {
      const payload = JSON.parse(event.body || '{}');
      if (!payload || typeof payload !== 'object') throw new Error('Invalid JSON');
      await store.setJSON('state', payload);
      return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: true }) };
    } catch (e) {
      return { statusCode: 400, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: false, error: e.message }) };
    }
  }
  return { statusCode: 405, headers: { 'Allow': 'GET, POST' }, body: 'Method Not Allowed' };
};
