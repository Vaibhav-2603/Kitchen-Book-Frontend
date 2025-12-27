import React, { useState } from 'react';
import Layout from '../components/Layout/Layout';

const styles = {
  pageWrapper: {
    minHeight: '100vh',
    display: 'flex',
    background: 'linear-gradient(to right, #6441A5, #2a0845)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    position: 'relative',
    overflow: 'hidden',
    animation: 'shine 3s ease-in-out infinite alternate',
  },
  container: {
    width: '100%',
    maxWidth: '500px',
    padding: '50px 60px',
    backgroundColor: '#ffffff',
    borderRadius: '15px',
    boxShadow: '0 16px 32px rgba(0, 0, 0, 0.14)',
    textAlign: 'center',
    zIndex: 1,
    animation: 'fadeIn 1.5s ease-out',
  },
  heading: {
    fontSize: '32px',
    marginBottom: '35px',
    color: '#000',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    borderRight: 'none',
    animation: 'fadeIn 1.5s ease-out',
  },
  inputField: {
    width: '100%',
    padding: '16px',
    margin: '15px 0 30px 0',
    border: '2px solid #ccc',
    borderRadius: '8px',
    fontSize: '20px',
  },
  deleteButton: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '20px',
    transition: 'background-color 0.3s, transform 0.2s ease-in-out',
  },
  successMessage: {
    color: '#27ae60',
    fontWeight: 'bold',
    marginTop: '25px',
    fontSize: '18px',
  },
  errorMessage: {
    color: '#e74c3c',
    fontWeight: 'bold',
    marginTop: '25px',
    fontSize: '18px',
  },
  emoji: {
    fontSize: '60px',
    marginTop: '20px',
    animation: 'zoomIn 0.6s ease-in-out',
  },
  confettiPiece: {
    position: 'absolute',
    animation: 'fall 3s linear forwards',
    fontSize: '24px',
    pointerEvents: 'none',
  },
};

const animationStyles = `
@keyframes shine {
  0% { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
}

@keyframes zoomIn {
  0% { transform: scale(0.3); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

@keyframes fall {
  0% { transform: translateY(-100px) rotate(0deg); opacity: 1; }
  100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
}

@keyframes fadeIn {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes float {
  0% { transform: translateY(0px); opacity: 1; }
  50% { transform: translateY(-20px); opacity: 0.6; }
  100% { transform: translateY(0px); opacity: 1; }
}
`;

const DeleteRecipe = () => {
  const [recipeName, setRecipeName] = useState('');
  const [responseMessage, setResponseMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [confettiPieces, setConfettiPieces] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const createConfetti = () => {
    const emojis = ['🎉', '✨', '💥', '🥳', '🎊'];
    const pieces = Array.from({ length: 30 }).map((_, i) => {
      const left = Math.random() * 100;
      const delay = Math.random() * 2;
      const duration = 3 + Math.random() * 2;
      const emoji = emojis[Math.floor(Math.random() * emojis.length)];
      return (
        <div
          key={i}
          style={{
            ...styles.confettiPiece,
            left: `${left}%`,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
          }}
        >
          {emoji}
        </div>
      );
    });
    setConfettiPieces(pieces);
    setTimeout(() => setConfettiPieces([]), 5000);
  };

  const handleDelete = async () => {
    if (!recipeName.trim()) {
      setErrorMessage('Please enter a recipe name');
      setResponseMessage('');
      return;
    }
    setIsLoading(true);

    try {
      const response = await fetch(
        `http://localhost:8080/recipe/deleteByName/${encodeURIComponent(recipeName)}`,
        { method: 'DELETE' }
      );

      setIsLoading(false);

      if (response.ok) {
        const data = await response.text();
        setResponseMessage(data);
        setErrorMessage('');
        setShowEmoji(true);
        createConfetti();
        setTimeout(() => setShowEmoji(false), 3000);
      } else {
        const errorText = await response.text();
        setErrorMessage(errorText || 'Failed to delete recipe');
        setResponseMessage('');
      }
    } catch (error) {
      setIsLoading(false);
      setErrorMessage('Network error or unexpected issue');
      setResponseMessage('');
    }
  };

  return (
    <Layout>
      <style>{animationStyles}</style>
      <div
        style={{
          ...styles.pageWrapper,
          background: 'linear-gradient(270deg, #6441A5, #2a0845, #6441A5)',
          backgroundSize: '600% 600%',
        }}
      >
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: '#ffffff33',
              animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
              zIndex: 0,
            }}
          />
        ))}
        {confettiPieces}
        <div style={styles.container}>
          <h2 style={styles.heading}>Delete Recipe by Name</h2>
          <input
            type="text"
            placeholder="Enter recipe name"
            value={recipeName}
            onChange={(e) => setRecipeName(e.target.value)}
            style={styles.inputField}
          />
          <button
            onClick={handleDelete}
            style={styles.deleteButton}
            onMouseOver={(e) => (e.target.style.backgroundColor = '#c0392b')}
            onMouseOut={(e) => (e.target.style.backgroundColor = '#e74c3c')}
            onMouseDown={(e) => (e.target.style.transform = 'scale(0.95)')}
            onMouseUp={(e) => (e.target.style.transform = 'scale(1)')}
          >
            Delete Recipe
          </button>
          {isLoading && <div style={{ marginTop: '15px' }}>⏳ Deleting...</div>}
          {responseMessage && <p style={styles.successMessage}>{responseMessage}</p>}
          {errorMessage && <p style={styles.errorMessage}>{errorMessage}</p>}
          {showEmoji && <div style={styles.emoji}>🎉</div>}
        </div>
      </div>
    </Layout>
  );
};

export default DeleteRecipe;
