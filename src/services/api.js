import { API_URL } from '../config';

const API_BASE = `${API_URL}/api`;

export const api = {
  // Auth
  register: async (userData) => {
    const res = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    return res.json();
  },

  login: async (credentials) => {
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return res.json();
  },

  // Quizzes
  createQuiz: async (userId, title) => {
    const res = await fetch(`${API_BASE}/quizzes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, title }),
    });
    return res.json();
  },

  getQuizzes: async (userId) => {
    const res = await fetch(`${API_BASE}/quizzes?userId=${userId}`);
    return res.json();
  },

  getQuiz: async (quizId) => {
    const res = await fetch(`${API_BASE}/quizzes/${quizId}`);
    return res.json();
  },

  getQuestions: async (quizId) => {
    const res = await fetch(`${API_BASE}/quizzes/${quizId}/questions`);
    return res.json();
  },

  // Add question with choices
  addQuestion: async (quizId, questionData) => {
    const res = await fetch(`${API_BASE}/quizzes/${quizId}/questions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: questionData.text,
        choices: questionData.choices || []
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to create question');
    }
    return data;
  },

  // Generate quiz with AI
  generateQuiz: async (title, userId) => {
    const res = await fetch(`${API_BASE}/ollama/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, userId }),
    });
    return res.json();
  },

  updateQuizTitle: async (quizId, title) => {
    const res = await fetch(`${API_BASE}/quizzes/${quizId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    return res.json();
  },

  updateQuestion: async (questionId, questionData) => {
    const res = await fetch(`${API_BASE}/questions/${questionId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(questionData),
    });
    return res.json();
  },

  updateUser: async (userId, userData) => {
    const res = await fetch(`${API_BASE}/users/${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    return res.json();
  },

  // Get all users
  getUsers: async () => {
    const res = await fetch(`${API_BASE}/users`);
    return res.json();
  },

  // Get all users with statistics
  getUsersWithStats: async () => {
    const res = await fetch(`${API_BASE}/users/stats/all`);
    return res.json();
  },

  // Get user by ID
  getUser: async (userId) => {
    const users = await api.getUsers();
    return users.find(u => u.id === parseInt(userId));
  },

  // Delete user
  deleteUser: async (userId) => {
    const res = await fetch(`${API_BASE}/users/${userId}`, {
      method: 'DELETE',
    });
    return res.json();
  },

  // Get choices for a question
  getChoices: async (questionId) => {
    const res = await fetch(`${API_BASE}/questions/${questionId}/choices`);
    return res.json();
  },

  // Update quiz with image
  updateQuiz: async (quizId, quizData) => {
    const res = await fetch(`${API_BASE}/quizzes/${quizId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(quizData),
    });
    return res.json();
  },

  // Delete quiz
  deleteQuiz: async (quizId) => {
    const res = await fetch(`${API_BASE}/quizzes/${quizId}`, {
      method: 'DELETE',
    });
    return res.json();
  },

  // AI chat for ChatWidget
  chatWithAI: async (message) => {
    const res = await fetch(`${API_BASE}/ollama/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    return res.json();
  },

  // Generate quiz with AI
  generateQuiz: async (title, userId) => {
    const res = await fetch(`${API_BASE}/ollama/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, userId }),
    });
    return res.json();
  },
};
