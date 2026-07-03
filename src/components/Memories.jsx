import React, { useState, useEffect } from 'react';
import { ImagePlus, MessageSquareHeart, Plus, X } from 'lucide-react';
import './Memories.css';

const Memories = () => {
  const [memories, setMemories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMemory, setNewMemory] = useState({ type: 'text', content: '', imageUrl: '' });

  useEffect(() => {
    const savedMemories = localStorage.getItem('sorryMemories');
    if (savedMemories) {
      setMemories(JSON.parse(savedMemories));
    } else {
      // Default memories
      setMemories([
        { id: 1, type: 'text', content: 'Our first date near the lake... I still remember the way you smiled.' },
        { id: 2, type: 'image', content: 'Remember this day?', imageUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800' }
      ]);
    }
  }, []);

  const saveMemories = (updatedMemories) => {
    setMemories(updatedMemories);
    localStorage.setItem('sorryMemories', JSON.stringify(updatedMemories));
  };

  const handleAddMemory = () => {
    if (!newMemory.content && !newMemory.imageUrl) return;
    
    const memory = {
      id: Date.now(),
      type: newMemory.type,
      content: newMemory.content,
      imageUrl: newMemory.imageUrl
    };
    
    const updated = [memory, ...memories];
    saveMemories(updated);
    setNewMemory({ type: 'text', content: '', imageUrl: '' });
    setIsModalOpen(false);
  };

  const deleteMemory = (id) => {
    const updated = memories.filter(m => m.id !== id);
    saveMemories(updated);
  };

  return (
    <section className="section memories-section">
      <div className="container">
        <div className="memories-header">
          <h2 className="heading-lg">Our Memories</h2>
          <button className="glass-button" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} /> Add Memory
          </button>
        </div>

        <div className="memories-grid">
          {memories.map((memory) => (
            <div key={memory.id} className="memory-card glass-panel animate-fade-in">
              <button className="delete-btn" onClick={() => deleteMemory(memory.id)}>
                <X size={16} />
              </button>
              
              {memory.type === 'image' && memory.imageUrl && (
                <div className="memory-image-container">
                  <img src={memory.imageUrl} alt="Memory" className="memory-image" />
                </div>
              )}
              
              {memory.content && (
                <div className="memory-content">
                  <p>{memory.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <button className="close-modal" onClick={() => setIsModalOpen(false)}>
              <X size={24} />
            </button>
            <h3 className="modal-title">Add a New Memory</h3>
            
            <div className="memory-type-selector">
              <button 
                className={`type-btn ${newMemory.type === 'text' ? 'active' : ''}`}
                onClick={() => setNewMemory({...newMemory, type: 'text'})}
              >
                <MessageSquareHeart size={18} /> Text
              </button>
              <button 
                className={`type-btn ${newMemory.type === 'image' ? 'active' : ''}`}
                onClick={() => setNewMemory({...newMemory, type: 'image'})}
              >
                <ImagePlus size={18} /> Image
              </button>
            </div>

            {newMemory.type === 'image' && (
              <input 
                type="text" 
                className="glass-input mb-4" 
                placeholder="Paste Image URL here..."
                value={newMemory.imageUrl}
                onChange={(e) => setNewMemory({...newMemory, imageUrl: e.target.value})}
              />
            )}

            <textarea 
              className="glass-input modal-textarea mb-4"
              placeholder={newMemory.type === 'image' ? "Caption (optional)..." : "Write your memory here..."}
              value={newMemory.content}
              onChange={(e) => setNewMemory({...newMemory, content: e.target.value})}
              rows={4}
            />
            
            <button className="glass-button primary w-full justify-center" onClick={handleAddMemory}>
              Save Memory
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Memories;
