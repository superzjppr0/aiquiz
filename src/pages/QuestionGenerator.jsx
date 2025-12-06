import React, { useState } from 'react';
import { api } from '../services/api';
import { useI18n } from '../i18n';

const defaultQuestion = () => ({
  id: crypto.randomUUID(),
  text: '',
  image: null,
  audio: null,
  choices: [
    { id: crypto.randomUUID(), text: '' },
    { id: crypto.randomUUID(), text: '' },
    { id: crypto.randomUUID(), text: '' },
    { id: crypto.randomUUID(), text: '' }
  ],
  correctChoiceId: null
});

const QuestionGenerator = () => {
  const { t } = useI18n();
  const [topic, setTopic] = useState('');
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [quizId, setQuizId] = useState(null);

  const generate = async () => {
    setLoading(true); setError('');
    try {
      const userId = localStorage.getItem('userId') || '1';
      const data = await api.generateQuiz(topic, userId);
      
      if (data.error) {
        setError(data.error);
        setLoading(false);
        return;
      }
      
      // Check if data.questions exists and is an array
      if (!data.questions || !Array.isArray(data.questions)) {
        setError('Invalid response from AI server. Please check if Ollama is running.');
        setLoading(false);
        return;
      }
      
      const formattedQuestions = data.questions.map(q => {
        const choices = (q.options || q.choices || []).map(c => ({
          id: crypto.randomUUID(),
          text: c.text,
          isCorrect: c.isCorrect
        }));
        const correctChoice = choices.find(c => c.isCorrect);
        return {
          id: crypto.randomUUID(),
          text: q.text,
          image: null,
          audio: null,
          choices: choices,
          correctChoiceId: correctChoice ? correctChoice.id : null
        };
      });
      
      setQuestions(formattedQuestions);
    } catch (e) {
      setError('Failed to generate questions: ' + e.message);
    } finally { setLoading(false); }
  };

  const onFileChange = (qid, type, file) => {
    setQuestions(prev => prev.map(q => q.id === qid ? { ...q, [type]: file } : q));
  };

  const setChoiceText = (qid, cid, value) => {
    setQuestions(prev => prev.map(q => q.id === qid ? { ...q, choices: q.choices.map(c => c.id===cid? { ...c, text: value } : c) } : q));
  };

  const setCorrect = (qid, cid) => {
    setQuestions(prev => prev.map(q => q.id === qid ? { ...q, correctChoiceId: cid } : q));
  };

  const save = async () => {
    try {
      const userIdStr = localStorage.getItem('userId');
      if (!userIdStr) {
        alert('Please login first');
        return;
      }
      const userId = parseInt(userIdStr);
      console.log('🚀 Starting save...', { userId, topic, questionCount: questions.length });
      
      // Create quiz
      console.log('📝 Creating quiz...');
      const quizResult = await api.createQuiz(userId, topic);
      console.log('✅ Quiz created:', quizResult);
      
      if (quizResult.error) {
        console.error('❌ Quiz creation failed:', quizResult.error);
        alert('Failed to create quiz: ' + quizResult.error);
        return;
      }
      
      const newQuizId = quizResult.quizId;
      setQuizId(newQuizId);
      
      // Save each question with choices
      console.log(`💾 Saving ${questions.length} questions...`);
      for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        console.log(`📌 Question ${i + 1}:`, { text: q.text, choicesCount: q.choices.length });
        
        try {
          const result = await api.addQuestion(newQuizId, {
            text: q.text,
            choices: q.choices.map(c => ({ text: c.text, isCorrect: c.isCorrect }))
          });
          console.log(`✅ Question ${i + 1} saved:`, result);
        } catch (err) {
          console.error(`❌ Failed to save question ${i + 1}:`, err);
          throw new Error(`Question ${i + 1} failed: ${err.message}`);
        }
      }
      
      console.log('🎉 All questions saved successfully!');
      alert(`Quiz saved successfully! ID: ${newQuizId}\nQuestions: ${questions.length}`);
    } catch (e) {
      console.error('💥 Save failed:', e);
      alert('Failed to save: ' + e.message);
    }
  };

  return (
    <div className="generator-page">
      <div className="generator-header">
        <h2>{t('AIGeneratorTitle')}</h2>
        <p>{t('AIGeneratorSubtitle')}</p>
      </div>
      <div className="generator-controls">
        <input 
          className="form-control" 
          placeholder={t('EnterTopic') || 'Enter topic (e.g., Photosynthesis)'} 
          value={topic} 
          onChange={(e)=>setTopic(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter' && topic.trim() && !loading) {
              generate();
            }
          }}
        />
        <button className="btn btn-primary" onClick={generate} disabled={!topic || loading}>{loading ? (t('Generating') || 'Generating…') : (t('Generate') || 'Generate')}</button>
      </div>
      {error && <div className="alert alert-danger mt-2">{error}</div>}

      <div className="questions-list">
        {questions.map((q, idx) => (
          <div key={q.id} className="question-card">
            <div className="question-header">
              <h4>Question {idx + 1}</h4>
              <input className="form-control" value={q.text} onChange={(e)=>setQuestions(prev=>prev.map(p=>p.id===q.id?{...p, text:e.target.value}:p))} />
            </div>
            <div className="media-inputs">
              <div>
                <label className="form-label">Image</label>
                <input type="file" accept="image/*" onChange={(e)=>onFileChange(q.id, 'image', e.target.files?.[0] ?? null)} />
              </div>
              <div>
                <label className="form-label">Audio</label>
                <input type="file" accept="audio/*" onChange={(e)=>onFileChange(q.id, 'audio', e.target.files?.[0] ?? null)} />
              </div>
            </div>
            <div className="choices-grid">
              {q.choices.map((c, i) => (
                <label key={c.id} className={`choice-edit ${q.correctChoiceId===c.id?'correct':''}`}>
                  <input type="radio" name={`correct_${q.id}`} checked={q.correctChoiceId===c.id} onChange={()=>setCorrect(q.id, c.id)} />
                  <input className="form-control" value={c.text} onChange={(e)=>setChoiceText(q.id, c.id, e.target.value)} />
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="generator-actions">
        <button className="btn btn-success" onClick={save} disabled={!questions.length}>Save Quiz</button>
      </div>
    </div>
  );
};

export default QuestionGenerator;
