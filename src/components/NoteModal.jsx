import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './NoteModal.scss';

const NoteModal = ({ isOpen, onClose, onSubmit, currentNote }) => {
  const { t } = useTranslation();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // Reset or Fill form when modal opens
  useEffect(() => {
    if (isOpen) {
      if (currentNote) {
        // Edit Mode: Fill fields
        setTitle(currentNote.title || currentNote.Title || '');
        setContent(currentNote.content || currentNote.Content || '');
      } else {
        // Create Mode: Clear fields
        setTitle('');
        setContent('');
      }
    }
  }, [currentNote, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert("Please fill in both fields");
      return;
    }
    // Pass data to App.js
    onSubmit({ title, content });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{currentNote ? t('edit_note') : t('create_new_note')}</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t('title_label')}</label>
            <input 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter title..."
              autoFocus
            />
          </div>

          <div className="form-group">
            <label>{t('content_label')}</label>
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter content..."
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              {t('cancel')}
            </button>
            <button type="submit" className="btn-submit">
              {currentNote ? t('update') : t('save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteModal;