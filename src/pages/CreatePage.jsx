import React from 'react';
import QuizBuilder from '../components/QuizBuilder';
import QuizPreview from '../components/QuizPreview';

const CreatePage = ({ quizData, setQuizData, setCurrentPage }) => {
  const [activeTab, setActiveTab] = React.useState('create');

  return (
    <div className="create-page">
      <div className="create-header">
        <button 
          className="btn btn-link"
          onClick={() => setCurrentPage('home')}
        >
          <i className="bi bi-chevron-left"></i> Back
        </button>
        <h2>Create Activity</h2>
        <div></div>
      </div>

      <div className="create-tabs">
        <button
          className={`tab-button ${activeTab === 'create' ? 'active' : ''}`}
          onClick={() => setActiveTab('create')}
        >
          <i className="bi bi-pencil-square"></i>
          Create
        </button>
        <button
          className={`tab-button ${activeTab === 'preview' ? 'active' : ''}`}
          onClick={() => setActiveTab('preview')}
        >
          <i className="bi bi-eye"></i>
          Preview
        </button>
      </div>

      <div className="create-content">
        {activeTab === 'create' ? (
          <QuizBuilder quizData={quizData} setQuizData={setQuizData} />
        ) : (
          <QuizPreview quizData={quizData} />
        )}
      </div>
    </div>
  );
};

export default CreatePage;
