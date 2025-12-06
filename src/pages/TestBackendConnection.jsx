import React, { useState } from 'react';

const TestBackendConnection = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const addResult = (test, success, message, data = null) => {
    setResults(prev => [...prev, { test, success, message, data, time: new Date().toLocaleTimeString() }]);
  };

  const runTests = async () => {
    setResults([]);
    setLoading(true);

    // Test 1: Backend connection
    try {
      const res = await fetch('http://localhost:5000/api/users');
      if (res.ok) {
        addResult('Backend Connection', true, 'Backend is running ✓');
      } else {
        addResult('Backend Connection', false, `HTTP ${res.status}: ${res.statusText}`);
      }
    } catch (err) {
      addResult('Backend Connection', false, 'Cannot connect to backend: ' + err.message);
    }

    // Test 2: Create Quiz
    let testQuizId = null;
    try {
      const res = await fetch('http://localhost:5000/api/quizzes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 1, title: 'Test Quiz ' + Date.now() })
      });
      const data = await res.json();
      if (res.ok && data.quizId) {
        testQuizId = data.quizId;
        addResult('Create Quiz', true, 'Quiz created successfully', data);
        
        // Test 3: Add Question with Choices
        try {
          const questionRes = await fetch(`http://localhost:5000/api/quizzes/${data.quizId}/questions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              text: 'What is 2 + 2?',
              choices: [
                { text: '3', isCorrect: false },
                { text: '4', isCorrect: true },
                { text: '5', isCorrect: false }
              ]
            })
          });
          const questionData = await questionRes.json();
          if (questionRes.ok) {
            addResult('Add Question', true, 'Question added successfully', questionData);
          } else {
            addResult('Add Question', false, 'Failed: ' + questionData.error, questionData);
          }
        } catch (err) {
          addResult('Add Question', false, 'Error: ' + err.message);
        }
      } else {
        addResult('Create Quiz', false, 'Failed: ' + data.error, data);
      }
    } catch (err) {
      addResult('Create Quiz', false, 'Error: ' + err.message);
    }

    // Test 4: Ollama Connection
    try {
      const res = await fetch('http://localhost:5000/api/ollama/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'JavaScript Basics', userId: 1 })
      });
      const data = await res.json();
      if (res.ok && data.questions) {
        addResult('Ollama AI', true, `Generated ${data.questions.length} questions`, data);
      } else {
        addResult('Ollama AI', false, 'Failed: ' + (data.error || 'Unknown'), data);
      }
    } catch (err) {
      addResult('Ollama AI', false, 'Error: ' + err.message);
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>🔧 Backend Test Suite</h1>
      <button 
        onClick={runTests} 
        disabled={loading}
        style={{
          padding: '12px 24px',
          fontSize: '16px',
          backgroundColor: loading ? '#ccc' : '#6366f1',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: loading ? 'not-allowed' : 'pointer',
          marginBottom: '20px'
        }}
      >
        {loading ? '⏳ Running Tests...' : '🚀 Run All Tests'}
      </button>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {results.map((result, idx) => (
          <div 
            key={idx}
            style={{
              padding: '16px',
              backgroundColor: result.success ? '#d1fae5' : '#fee2e2',
              border: `2px solid ${result.success ? '#10b981' : '#ef4444'}`,
              borderRadius: '8px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <span style={{ fontSize: '24px' }}>{result.success ? '✅' : '❌'}</span>
              <div>
                <strong style={{ fontSize: '18px' }}>{result.test}</strong>
                <span style={{ marginLeft: '12px', color: '#666', fontSize: '14px' }}>{result.time}</span>
              </div>
            </div>
            <p style={{ margin: '8px 0 0 36px', color: '#333' }}>{result.message}</p>
            {result.data && (
              <details style={{ marginTop: '8px', marginLeft: '36px' }}>
                <summary style={{ cursor: 'pointer', color: '#6366f1', fontWeight: 'bold' }}>
                  View Response Data
                </summary>
                <pre style={{ 
                  backgroundColor: '#f3f4f6', 
                  padding: '12px', 
                  borderRadius: '4px', 
                  overflow: 'auto',
                  fontSize: '12px',
                  marginTop: '8px'
                }}>
                  {JSON.stringify(result.data, null, 2)}
                </pre>
              </details>
            )}
          </div>
        ))}
      </div>

      {results.length === 0 && !loading && (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          color: '#9ca3af',
          fontSize: '18px'
        }}>
          Click "Run All Tests" to start testing the backend
        </div>
      )}
    </div>
  );
};

export default TestBackendConnection;
