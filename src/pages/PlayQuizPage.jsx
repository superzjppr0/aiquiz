import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useI18n } from '../i18n';

const PlayQuizPage = ({ setCurrentPage, setEditQuizData }) => {
  const { t } = useI18n();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hostCode, setHostCode] = useState(null);
  const [selectedQuizForHost, setSelectedQuizForHost] = useState(null);

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    try {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        setLoading(false);
        return;
      }
      const data = await api.getQuizzes(userId);
      setQuizzes(data);
    } catch (e) {
      console.error('Failed to load quizzes:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleEditQuiz = async (quiz) => {
    try {
      const questionsData = await api.getQuestions(quiz.quiz_id);
      
      const questionsWithChoices = await Promise.all(
        questionsData.map(async (q) => {
          const choices = await api.getChoices(q.question_id);
          return {
            text: q.question_text,
            type: q.question_type || 'multiple-choice',
            image: q.image_url || null,
            audio: q.audio_url || null,
            options: choices.map(c => ({
              text: c.choice_text,
              isCorrect: c.is_correct
            }))
          };
        })
      );
      
      setEditQuizData({
        quiz_id: quiz.quiz_id,
        title: quiz.title,
        description: quiz.description || '',
        image: quiz.image || null,
        questions: questionsWithChoices
      });
      
      setCurrentPage('create');
    } catch (e) {
      console.error('Failed to load quiz for editing:', e);
      alert('Error loading quiz for editing');
    }
  };

  const handleDeleteQuiz = async (quizId) => {
    if (!confirm('Are you sure you want to delete this quiz?')) return;
    
    try {
      await api.deleteQuiz(quizId);
      setQuizzes(quizzes.filter(q => q.quiz_id !== quizId));
    } catch (e) {
      console.error('Failed to delete quiz:', e);
      alert('Error deleting quiz');
    }
  };

  const handleHostQuiz = (quiz) => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setHostCode(code);
    setSelectedQuizForHost(quiz);
  };

  const handleShareQuiz = (quiz) => {
    const shareUrl = `${window.location.origin}/quiz/${quiz.quiz_id}`;
    navigator.clipboard.writeText(shareUrl);
    alert('Link đã được sao chép vào clipboard!\n' + shareUrl);
  };

  const closeHostModal = () => {
    setHostCode(null);
    setSelectedQuizForHost(null);
  };

  if (loading) {
    return (
      <div className="dashboard-page">
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>📚 Library</h1>
        <p className="dashboard-subtitle">Manage your quizzes: Edit, Delete, or Host for students</p>
      </div>

      {quizzes.length === 0 ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
          <div style={{ fontSize: '64px', marginBottom: '1rem' }}>📚</div>
          <h3>No quizzes available</h3>
          <p style={{ color: '#9ca3af', marginBottom: '2rem' }}>
            Create your first quiz to get started!
          </p>
          <button className="btn btn-primary" onClick={() => setCurrentPage('create')}>
            <i className="bi bi-plus-lg"></i> Create Quiz
          </button>
        </div>
      ) : (
        <div className="quiz-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
          marginTop: '2rem'
        }}>
          {quizzes.map(quiz => (
            <div 
              key={quiz.quiz_id}
              className="quiz-card-edit"
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '1.5rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                border: '2px solid #e5e7eb'
              }}
            >
              {quiz.image ? (
                <img 
                  src={quiz.image}
                  alt={quiz.title}
                  style={{
                    width: '100%',
                    height: '150px',
                    objectFit: 'cover',
                    borderRadius: '12px',
                    marginBottom: '1rem'
                  }}
                />
              ) : (
                <div style={{
                  width: '100%',
                  height: '150px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '12px',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '48px'
                }}>
                  📝
                </div>
              )}
              <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>{quiz.title}</h3>
              <p style={{ color: '#6b7280', margin: '0 0 1rem 0', fontSize: '0.9rem' }}>
                {quiz.description || 'No description'}
              </p>
              <div style={{ fontSize: '0.85rem', color: '#9ca3af', marginBottom: '1rem' }}>
                <i className="bi bi-calendar"></i> {new Date(quiz.created_at).toLocaleDateString()}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  <button 
                    className="btn btn-sm"
                    onClick={() => handleEditQuiz(quiz)}
                    style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 1rem',
                      fontWeight: '500'
                    }}
                  >
                    <i className="bi bi-pencil"></i> Edit
                  </button>
                  <button 
                    className="btn btn-sm" 
                    onClick={() => handleDeleteQuiz(quiz.quiz_id)}
                    style={{
                      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                      color: 'white',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 1rem',
                      fontWeight: '500'
                    }}
                  >
                    <i className="bi bi-trash"></i> Delete
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  <button 
                    className="btn btn-sm"
                    onClick={() => handleHostQuiz(quiz)}
                    style={{
                      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                      color: 'white',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 1rem',
                      fontWeight: '500'
                    }}
                  >
                    <i className="bi bi-broadcast"></i> Host
                  </button>
                  <button 
                    className="btn btn-sm"
                    onClick={() => handleShareQuiz(quiz)}
                    style={{
                      background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                      color: 'white',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 1rem',
                      fontWeight: '500'
                    }}
                  >
                    <i className="bi bi-share"></i> Share
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Host Modal with QR Code */}
      {hostCode && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999
        }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '2rem',
            maxWidth: '500px',
            width: '90%',
            textAlign: 'center',
            position: 'relative'
          }}>
            <button 
              onClick={closeHostModal}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'transparent',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: '#9ca3af'
              }}
            >
              <i className="bi bi-x"></i>
            </button>
            
            <div style={{ fontSize: '64px', marginBottom: '1rem' }}>🎮</div>
            <h2 style={{ marginBottom: '0.5rem', color: '#1f2937' }}>Host Quiz Session</h2>
            <p style={{ color: '#6b7280', marginBottom: '2rem' }}>{selectedQuizForHost?.title}</p>
            
            <div style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              padding: '2rem',
              borderRadius: '16px',
              marginBottom: '1.5rem'
            }}>
              <div style={{
                fontSize: '3rem',
                fontWeight: 'bold',
                color: 'white',
                letterSpacing: '0.5rem',
                fontFamily: 'monospace'
              }}>
                {hostCode}
              </div>
            </div>
            
            <div style={{
              background: '#f9fafb',
              padding: '1.5rem',
              borderRadius: '12px',
              marginBottom: '1.5rem'
            }}>
              <p style={{ fontSize: '0.9rem', color: '#6b7280', margin: 0 }}>
                <i className="bi bi-info-circle"></i> Students can join using this code
              </p>
            </div>
            
            <button 
              className="btn btn-primary"
              onClick={closeHostModal}
              style={{ width: '100%', padding: '0.75rem' }}
            >
              Start Session
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlayQuizPage;
