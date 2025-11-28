import React from 'react';
import { useTranslation } from 'react-i18next';

const NoteList = ({ notes, onEdit, onDelete }) => {
  const { t } = useTranslation();

  if (!notes || notes.length === 0) {
    return <p>{t('no_notes')}</p>;
  }

  return (
    <div className="notes-grid">
      {notes.map((note, index) => {
        // Robust ID check
        const realId = note.id || note.Id || note.ID || index;
        
        return (
          <div key={realId} className="note-card">
            <h3>{note.title || note.Title}</h3>
            <p>{note.content || note.Content}</p>
            <div className="card-actions">
              <button onClick={() => onEdit(note)}>{t('edit')}</button>
              <button className="delete-btn" onClick={() => onDelete(realId)}>
                {t('delete')}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default NoteList;