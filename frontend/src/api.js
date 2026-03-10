const API_BASE = 'http://localhost:8000/api/experiments';

// ── Experiment API ──

export async function listExperiments() {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error('Failed to fetch experiments');
  return res.json();
}

export async function createExperiment(data = {}) {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: data.name || 'Untitled Experiment',
      width: data.width || 1200,
      depth: data.depth || 600,
      height: data.height || 50,
    }),
  });
  if (!res.ok) throw new Error('Failed to create experiment');
  return res.json();
}

export async function getExperiment(id) {
  const res = await fetch(`${API_BASE}/${id}`);
  if (!res.ok) throw new Error('Failed to fetch experiment');
  return res.json();
}

export async function updateExperiment(id, data) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update experiment');
  return res.json();
}

export async function deleteExperiment(id) {
  const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete experiment');
}

// ── Equipment API ──

export async function addEquipment(experimentId, data) {
  const res = await fetch(`${API_BASE}/${experimentId}/equipment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to add equipment');
  return res.json();
}

export async function updateEquipment(experimentId, equipmentId, data) {
  const res = await fetch(`${API_BASE}/${experimentId}/equipment/${equipmentId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update equipment');
  return res.json();
}

export async function deleteEquipment(experimentId, equipmentId) {
  const res = await fetch(`${API_BASE}/${experimentId}/equipment/${equipmentId}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete equipment');
}
