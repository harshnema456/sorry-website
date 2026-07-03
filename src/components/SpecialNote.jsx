import React, { useState, useEffect } from 'react';
import { Edit3, CheckCircle2 } from 'lucide-react';
import './SpecialNote.css';

const SpecialNote = () => {
  const [note, setNote] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const savedNote = localStorage.getItem('sorryNote');
    if (savedNote) {
      setNote(savedNote);
    } else {
      setNote('I know I messed up. I just want to say I am truly sorry from the bottom of my heart. 💔');
    }
  }, []);

  const saveNote = () => {
    localStorage.setItem('sorryNote', note);
    setIsEditing(false);
  };

  return (
    <section id="special-note" className="section note-section">
      <div className="container">
        <div className="glass-panel note-panel">
          <h2 className="heading-lg text-gradient">A Special Note</h2>
          
          <div className="note-content">
            {isEditing ? (
              <div className="edit-mode">
                <textarea 
                  className="glass-input note-textarea" 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Type your special sorry note here..."
                  rows={5}
                />
                <button className="glass-button primary" onClick={saveNote}>
                  <CheckCircle2 size={18} /> Save Note
                </button>
              </div>
            ) : (
              <div className="view-mode">
                <p className="note-text">{note}</p>
                <button className="glass-button" onClick={() => setIsEditing(true)}>
                  <Edit3 size={18} /> Edit Note
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialNote;
