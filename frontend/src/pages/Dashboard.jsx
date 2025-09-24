import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Note from '../components/Note';

const Dashboard = () => {
  const { user, logout, updateUserTenantPlan } = useAuth();
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const isFreeTierLimitReached = user?.tenant?.plan === 'FREE' && notes.length >= 3;

  const fetchNotes = async () => {
    try {
      const response = await api.get('/notes');
      setNotes(response.data);
    } catch (err) {
      console.error('Failed to fetch notes:', err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleCreateNote = async (e) => {
    e.preventDefault();
    setError('');
    if (isFreeTierLimitReached) {
        setError('Upgrade to Pro to add more notes.');
        return;
    }
    try {
      await api.post('/notes', { title, content });
      setTitle('');
      setContent('');
      fetchNotes();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create note.');
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      fetchNotes(); // Refetch notes after deleting
    } catch (err) {
      console.error('Failed to delete note:', err);
    }
  };
  
  const handleUpgrade = async () => {
      try {
          await api.post(`/tenants/${user.tenant.slug}/upgrade`);
          updateUserTenantPlan('PRO');
          alert('Successfully upgraded to Pro Plan!');
      } catch (err) {
          alert('Failed to upgrade.');
      }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Dashboard</h2>
        <div>
          <span>{user?.email} ({user?.role}) | Tenant: {user?.tenant?.slug.toUpperCase()} | Plan: <strong>{user?.tenant?.plan}</strong></span>
          <button onClick={logout} style={{ marginLeft: '15px' }}>Logout</button>
        </div>
      </div>
      <hr/>

      <h3>Create New Note</h3>
      {user?.tenant?.plan === 'FREE' && (
        <div style={{ border: '1px solid orange', padding: '10px', marginBottom: '15px' }}>
          <p>You are on the <b>Free Plan</b>. You can create up to 3 notes.</p>
          <p>Notes created: {notes.length} / 3</p>
          {user.role === 'ADMIN' && <button onClick={handleUpgrade}>Upgrade to Pro</button>}
        </div>
      )}

      <form onSubmit={handleCreateNote}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          disabled={isFreeTierLimitReached}
        />
        <br/><br/>
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          disabled={isFreeTierLimitReached}
        />
        <br/><br/>
        <button type="submit" disabled={isFreeTierLimitReached}>Add Note</button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </form>
      
      <hr/>

      <h3>Your Notes</h3>
      {notes.length > 0 ? (
        notes.map((note) => (
          <Note key={note.id} note={note} onDelete={handleDeleteNote} />
        ))
      ) : (
        <p>No notes yet. Create one above!</p>
      )}
    </div>
  );
};

export default Dashboard;