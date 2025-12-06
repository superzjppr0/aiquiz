import React, { useState } from 'react';
import { useI18n } from '../i18n';

const QuestionForm = ({ onAdd, onCancel, initialData }) => {
  const [questionType, setQuestionType] = useState(initialData?.type || 'multiple');
  const [questionText, setQuestionText] = useState(initialData?.text || '');
  const [options, setOptions] = useState(
    initialData?.options || initialData?.choices || [
      { text: '', isCorrect: true },
      { text: '', isCorrect: false },
      { text: '', isCorrect: false },
      { text: '', isCorrect: false }
    ]
  );

  const handleQuestionTextChange = (e) => {
    setQuestionText(e.target.value);
  };

  const handleOptionChange = (index, field, value) => {
    let newOptions = [...options];
    if (field === 'text') {
      newOptions[index].text = value;
    } else if (field === 'isCorrect') {
      if (questionType === 'multiple') {
        newOptions[index].isCorrect = value;
      } else {
        newOptions = newOptions.map((opt, i) => ({
          ...opt,
          isCorrect: i === index ? value : false
        }));
      }
    }
    setOptions(newOptions);
  };

  const addOption = () => {
    setOptions([...options, { text: '', isCorrect: false }]);
  };

  const removeOption = (index) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const { t } = useI18n();
  const [image, setImage] = useState(null);
  const [audio, setAudio] = useState(null);

  const handleSubmit = () => {
    if (!questionText.trim()) {
      alert(t('PleaseEnterQuestion') || 'Please enter question');
      return;
    }

    const filledOptions = options.filter(opt => opt.text.trim());
    if (filledOptions.length < 2) {
      alert(t('PleaseEnterTwoAnswers') || 'Please enter at least 2 answers');
      return;
    }

    if (!filledOptions.some(opt => opt.isCorrect)) {
      alert(t('PleaseSelectCorrect') || 'Please select at least 1 correct answer');
      return;
    }

    onAdd({
      text: questionText,
      type: questionType,
      options: filledOptions,
      image,
      audio
    });

    setQuestionText('');
    setOptions([
      { text: '', isCorrect: true },
      { text: '', isCorrect: false },
      { text: '', isCorrect: false },
      { text: '', isCorrect: false }
    ]);
  };

  return (
    <div className="question-form">
      <div className="form-title">
        <i className="bi bi-plus-circle"></i>
        {initialData ? (t('EditQuestion') || 'Edit Question') : (t('AddNewQuestion') || 'Add New Question')}
      </div>

      <div className="form-group">
        <label className="form-label">{t('QuestionType') || 'Question Type'}</label>
        <div className="question-type-group">
          <div className="type-option">
            <input
              type="radio"
              id="type-multiple"
              name="questionType"
              value="multiple"
              checked={questionType === 'multiple'}
              onChange={(e) => setQuestionType(e.target.value)}
            />
            <label htmlFor="type-multiple">
              <i className="bi bi-collection me-2"></i>
              {t('MultipleAnswers') || 'Multiple Answers'}
            </label>
          </div>
          <div className="type-option">
            <input
              type="radio"
              id="type-single"
              name="questionType"
              value="single"
              checked={questionType === 'single'}
              onChange={(e) => setQuestionType(e.target.value)}
            />
            <label htmlFor="type-single">
              <i className="bi bi-check-circle me-2"></i>
              {t('SingleAnswer') || 'Single Answer'}
            </label>
          </div>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">{t('QuestionContent') || 'Question Content'}</label>
        <textarea
          placeholder={t('EnterYourQuestion') || 'Enter your question...'}
          value={questionText}
          onChange={handleQuestionTextChange}
          className="form-control"
          style={{ minHeight: '100px' }}
        ></textarea>
      </div>

      <div className="media-upload-section">
        <p className="section-hint">
          <i className="bi bi-info-circle"></i>
          {t('AttachMedia') || 'Attach media (optional)'}
        </p>
        <div className="media-upload-grid">
          <div className="upload-box">
            <label className="upload-label">
              <i className="bi bi-image"></i>
              <span>{t('Image') || 'Image'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => setImage(reader.result);
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </label>
            {image && (
              <div className="preview-box">
                <img src={image} alt="Preview" />
                <button type="button" onClick={() => setImage(null)} className="remove-btn">
                  <i className="bi bi-x-circle"></i>
                </button>
              </div>
            )}
          </div>

          <div className="upload-box">
            <label className="upload-label">
              <i className="bi bi-music-note-beamed"></i>
              <span>{t('Audio') || 'Audio'}</span>
              <input
                type="file"
                accept="audio/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => setAudio(reader.result);
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </label>
            {audio && (
              <div className="preview-box audio-preview">
                <audio controls src={audio} />
                <button type="button" onClick={() => setAudio(null)} className="remove-btn">
                  <i className="bi bi-x-circle"></i>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">
          <i className="bi bi-list-check me-2"></i>
          {t('Answers') || 'Answers'}
        </label>

        <div className="options-container">
          {options.map((option, index) => (
            <div key={index} className="option-input-group">
              <input
                type="text"
                placeholder={`${t('Answer') || 'Answer'} ${index + 1}`}
                value={option.text}
                onChange={(e) => handleOptionChange(index, 'text', e.target.value)}
                className="form-control"
              />
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 0, whiteSpace: 'nowrap' }}>
                <input
                  type={questionType === 'multiple' ? 'checkbox' : 'radio'}
                  name={questionType === 'single' ? 'correct-answer' : ''}
                  checked={option.isCorrect}
                  onChange={(e) => handleOptionChange(index, 'isCorrect', e.target.checked)}
                  style={{ cursor: 'pointer' }}
                />
                <span style={{ fontSize: '0.85rem' }}>
                  {option.isCorrect ? (t('Correct') || '✓ Correct') : (t('Incorrect') || 'Incorrect')}
                </span>
              </label>
              {options.length > 2 && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => removeOption(index)}
                >
                  <i className="bi bi-trash-fill"></i>
                </button>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          className="btn btn-outline"
          onClick={addOption}
          style={{ marginTop: '1rem' }}
        >
          <i className="bi bi-plus-lg"></i>
          {t('AddAnswer') || 'Add Answer'}
        </button>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn btn-primary btn-lg"
          onClick={handleSubmit}
        >
          <i className="bi bi-check-circle"></i>
          {initialData ? (t('Update') || 'Update') : (t('AddQuestion') || 'Add Question')}
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-lg"
          onClick={onCancel}
        >
          <i className="bi bi-x-circle"></i>
          {t('Cancel') || 'Cancel'}
        </button>
      </div>
    </div>
  );
};

export default QuestionForm;
