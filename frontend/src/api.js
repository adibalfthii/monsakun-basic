const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Helper agar tidak mengulang fetch dan pengecekan error
async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Terjadi kesalahan pada server.');
  }
  return data;
}

export const getLevels = () => request('/api/levels');

export const getProblemsByLevel = (levelId) =>
  request(`/api/levels/${levelId}/problems`);

export const checkAnswer = (problemId, selectedIndices) =>
  request('/api/problems/check', {
    method: 'POST',
    body: JSON.stringify({
      problem_id: problemId,
      selected_indices: selectedIndices,
    }),
  });

export const saveScore = (studentName, levelId, score) =>
  request('/api/scores', {
    method: 'POST',
    body: JSON.stringify({
      student_name: studentName,
      level_id: levelId,
      score,
    }),
  });

export const getScores = (levelId) =>
  request(levelId ? `/api/scores?level_id=${levelId}` : '/api/scores');

export const getAdminProblems = (levelId) =>
  request(
    levelId ? `/api/admin/problems?level_id=${levelId}` : '/api/admin/problems'
  );

export const createProblem = (payload) =>
  request('/api/admin/problems', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const updateProblem = (id, payload) =>
  request(`/api/admin/problems/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });

export const deleteProblem = (id) =>
  request(`/api/admin/problems/${id}`, {
    method: 'DELETE',
  });