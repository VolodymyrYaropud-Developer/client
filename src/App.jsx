import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { fetchNotes, createNote, updateNote, deleteNote } from './features/notesSlice';
import NoteModal from './components/NoteModal';
import Header from './components/Header';
import NoteList from './components/NoteList';
import './App.scss';

function App() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const notes = useSelector((state) => state.notes.items);
  
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    dispatch(fetchNotes());
  }, [dispatch]);

  const handleOpenCreate = () => {
    setSelectedNote(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (note) => {
    setSelectedNote(note);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(t('delete') + "?")) {
      dispatch(deleteNote(id));
    }
  };

  const handleModalSubmit = async (formData) => {
    if (selectedNote) {
      const idToUpdate = selectedNote.id || selectedNote.Id || selectedNote.ID;
      await dispatch(updateNote({ 
        id: idToUpdate, 
        data: { title: formData.title, content: formData.content } 
      }));
    } else {
      await dispatch(createNote(formData));
    }
    setModalOpen(false);
  };

  return (
    <div className="app-container">
      <Header onAddNote={handleOpenCreate} />

      <NoteList 
        notes={notes} 
        onEdit={handleOpenEdit} 
        onDelete={handleDelete} 
      />

      <NoteModal 
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleModalSubmit}
        currentNote={selectedNote}
      />
    </div>
  );
}

export default App;