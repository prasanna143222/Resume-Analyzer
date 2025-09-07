import React, { useState } from 'react';

// UploadForm Component
const UploadForm = ({ onFileSelect, loading, error }) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect({ target: { files: [e.dataTransfer.files[0]] } });
    }
  };

  return (
    <div className="upload-container">
      <div 
        className={`upload-box ${dragActive ? 'drag-active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="upload-content">
          <svg className="upload-icon" viewBox="0 0 24 24" width="48" height="48">
            <path fill="currentColor" d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
          </svg>
          <h3>Upload Your Resume</h3>
          <p>Drag and drop a PDF file here, or click to browse</p>
          <input 
            type="file" 
            accept="application/pdf,.pdf" 
            onChange={onFileSelect}
            className="file-input"
            disabled={loading}
          />
          <button 
            className={`upload-btn ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading ? 'Analyzing...' : 'Choose File'}
          </button>
        </div>
      </div>
      {error && (
        <div className="error-message">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path fill="currentColor" d="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z" />
          </svg>
          {error}
        </div>
      )}
    </div>
  );
};

export default UploadForm