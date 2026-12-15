const BASE = typeof __API_URL__ === 'string' ? __API_URL__ : 'http://localhost:3001';
const URL = `${BASE}/complaints`;

async function request(url, method = 'GET', body) {
  const options = { method };
  if (body) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }
  const response = await fetch(url, options);
  if (!response.ok) {
    if (method === 'GET' && response.status === 404) return [];
    throw new Error('Request failed with status ' + response.status);
  }
  return response.json();
}

export const getComplaints = () => request(URL);
export const addComplaint = (data) => request(URL, 'POST', data);
export const updateComplaint = (id, data) => request(`${URL}/${id}`, 'PUT', data);
export const deleteComplaint = (id) => request(`${URL}/${id}`, 'DELETE');
