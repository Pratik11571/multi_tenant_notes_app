import React from 'react';

const Note = ({ note, onDelete }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
      <h4>{note.title}</h4>
      <p>{note.content}</p>
      <p><small>Created: {new Date(note.createdAt).toLocaleString()}</small></p>
      <button onClick={() => onDelete(note.id)} style={{ backgroundColor: '#ff4d4d', color: 'white' }}>Delete</button>
    </div>
  );
};

export default Note;