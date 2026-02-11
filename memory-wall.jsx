import React, { useState } from 'react';

const PASTEL_COLORS = [
  '#FFE5E5', // soft pink
  '#E5F3FF', // soft blue
  '#E5FFE5', // soft mint
  '#FFF5E5', // soft peach
  '#F5E5FF', // soft lavender
  '#FFFFE5', // soft yellow
];

const MediaItem = ({ item, onRemove, index }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ 
    x: 100 + (index % 3) * 320, 
    y: 150 + Math.floor(index / 3) * 350 
  });

  const handleDrag = (e) => {
    if (e.clientX === 0 && e.clientY === 0) return;
    setPosition({ 
      x: e.clientX - 150, 
      y: e.clientY - 150 
    });
  };

  return (
    <div
      draggable
      onDragStart={() => setIsDragging(true)}
      onDrag={handleDrag}
      onDragEnd={() => setIsDragging(false)}
      style={{
        position: 'absolute',
        left: position.x + 'px',
        top: position.y + 'px',
        cursor: isDragging ? 'grabbing' : 'grab',
        transition: isDragging ? 'none' : 'all 0.3s ease',
        zIndex: isDragging ? 1000 : 1,
      }}
    >
      <div style={{
        background: 'white',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
        width: '300px',
        position: 'relative',
      }}>
        {item.type === 'image' ? (
          <img 
            src={item.url} 
            alt="" 
            style={{ 
              width: '100%', 
              height: '300px', 
              objectFit: 'cover',
              display: 'block'
            }} 
          />
        ) : (
          <video 
            src={item.url} 
            controls 
            style={{ 
              width: '100%', 
              height: '300px', 
              objectFit: 'cover',
              display: 'block'
            }} 
          />
        )}
        <button
          onClick={onRemove}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(255,255,255,0.95)',
            color: '#666',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            cursor: 'pointer',
            fontSize: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.background = '#ff6b6b';
            e.target.style.color = 'white';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.95)';
            e.target.style.color = '#666';
          }}
        >
          ×
        </button>
      </div>
    </div>
  );
};

const NoteItem = ({ note, onUpdate, onRemove, onColorChange, index }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ 
    x: 150 + (index % 3) * 300, 
    y: 200 + Math.floor(index / 3) * 320 
  });
  const [showColorPicker, setShowColorPicker] = useState(false);

  const handleDrag = (e) => {
    if (e.clientX === 0 && e.clientY === 0) return;
    setPosition({ 
      x: e.clientX - 130, 
      y: e.clientY - 130 
    });
  };

  return (
    <div
      draggable
      onDragStart={() => setIsDragging(true)}
      onDrag={handleDrag}
      onDragEnd={() => setIsDragging(false)}
      style={{
        position: 'absolute',
        left: position.x + 'px',
        top: position.y + 'px',
        cursor: isDragging ? 'grabbing' : 'grab',
        transition: isDragging ? 'none' : 'all 0.3s ease',
        zIndex: isDragging ? 1000 : 1,
      }}
    >
      <div style={{
        background: note.color,
        padding: '24px',
        width: '260px',
        minHeight: '200px',
        borderRadius: '16px',
        position: 'relative',
        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
      }}>
        <textarea
          value={note.text}
          onChange={(e) => onUpdate(e.target.value)}
          placeholder="Write something..."
          style={{
            width: '100%',
            minHeight: '140px',
            border: 'none',
            background: 'transparent',
            resize: 'none',
            fontFamily: "'Georgia', serif",
            fontSize: '15px',
            lineHeight: '1.6',
            outline: 'none',
            color: '#333',
          }}
        />
        
        <div style={{
          display: 'flex',
          gap: '8px',
          marginTop: '12px',
        }}>
          <button
            onClick={() => setShowColorPicker(!showColorPicker)}
            style={{
              background: 'rgba(255,255,255,0.5)',
              border: 'none',
              borderRadius: '8px',
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: '12px',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.8)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.5)'}
          >
            🎨
          </button>
          
          <button
            onClick={onRemove}
            style={{
              background: 'rgba(255,255,255,0.5)',
              border: 'none',
              borderRadius: '8px',
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: '12px',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(255,107,107,0.3)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.5)'}
          >
            ×
          </button>
        </div>

        {showColorPicker && (
          <div style={{
            position: 'absolute',
            bottom: '100%',
            left: '0',
            marginBottom: '8px',
            background: 'white',
            borderRadius: '12px',
            padding: '12px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
            display: 'flex',
            gap: '8px',
          }}>
            {PASTEL_COLORS.map((color) => (
              <button
                key={color}
                onClick={() => {
                  onColorChange(color);
                  setShowColorPicker(false);
                }}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: color,
                  border: note.color === color ? '3px solid #333' : 'none',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease',
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default function MinimalScrapbook() {
  const [items, setItems] = useState([]);

  const addMedia = (type) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = type === 'image' ? 'image/*' : 'video/*';
    input.onchange = (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) {
        const url = URL.createObjectURL(file);
        setItems(prev => [...prev, { 
          id: Date.now(), 
          type: type === 'image' ? 'image' : 'video', 
          url 
        }]);
      }
    };
    input.click();
  };

  const addNote = () => {
    setItems(prev => [...prev, { 
      id: Date.now(), 
      type: 'note', 
      text: '', 
      color: PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)] 
    }]);
  };

  const removeItem = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateNoteText = (id, text) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, text } : item
    ));
  };

  const updateNoteColor = (id, color) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, color } : item
    ));
  };

  const mediaItems = items.filter(item => item.type === 'image' || item.type === 'video');
  const noteItems = items.filter(item => item.type === 'note');

  return (
    <div style={{ 
      width: '100vw', 
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #fdfcfb 0%, #f7f5f2 100%)',
      fontFamily: "'Inter', -apple-system, sans-serif",
      position: 'relative',
      paddingBottom: '100px',
    }}>
      {/* Header */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(0,0,0,0.05)',
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1000,
      }}>
        <h1 style={{
          margin: 0,
          fontSize: '24px',
          fontWeight: '300',
          letterSpacing: '2px',
          color: '#333',
        }}>
          MEMORY WALL
        </h1>

        <div style={{
          display: 'flex',
          gap: '12px',
        }}>
          <button
            onClick={() => addMedia('image')}
            style={{
              background: '#E5F3FF',
              color: '#4A90E2',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '24px',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '500',
              letterSpacing: '0.5px',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 8px rgba(74,144,226,0.1)',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#4A90E2';
              e.target.style.color = 'white';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#E5F3FF';
              e.target.style.color = '#4A90E2';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            Add Image
          </button>

          <button
            onClick={() => addMedia('video')}
            style={{
              background: '#FFE5E5',
              color: '#E27474',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '24px',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '500',
              letterSpacing: '0.5px',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 8px rgba(226,116,116,0.1)',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#E27474';
              e.target.style.color = 'white';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#FFE5E5';
              e.target.style.color = '#E27474';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            Add Video
          </button>

          <button
            onClick={addNote}
            style={{
              background: '#F5E5FF',
              color: '#B074E2',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '24px',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '500',
              letterSpacing: '0.5px',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 8px rgba(176,116,226,0.1)',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#B074E2';
              e.target.style.color = 'white';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#F5E5FF';
              e.target.style.color = '#B074E2';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            Add Note
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div style={{
        marginTop: '100px',
        position: 'relative',
        minHeight: 'calc(100vh - 100px)',
      }}>
        {mediaItems.map((item, index) => (
          <MediaItem
            key={item.id}
            item={item}
            index={index}
            onRemove={() => removeItem(item.id)}
          />
        ))}

        {noteItems.map((item, index) => (
          <NoteItem
            key={item.id}
            note={item}
            index={index}
            onUpdate={(text) => updateNoteText(item.id, text)}
            onColorChange={(color) => updateNoteColor(item.id, color)}
            onRemove={() => removeItem(item.id)}
          />
        ))}

        {items.length === 0 && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            color: '#bbb',
          }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>✨</div>
            <div style={{ fontSize: '18px', fontWeight: '300', letterSpacing: '1px' }}>
              Start creating your memory wall
            </div>
            <div style={{ fontSize: '14px', marginTop: '8px', opacity: 0.6 }}>
              Click the buttons above to add images, videos, or notes
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
