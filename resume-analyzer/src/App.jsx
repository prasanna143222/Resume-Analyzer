import React, { useState } from 'react';
import { parsePDF } from './utils/pdfParser';
import UploadForm from './components/UploadForm/UploadForm';
import ResultView from './components/ResultView/ResultView';
import LoadingSpinner from './components/LoadingSpinner/LoadingSpinner';

function App() {
  const [jsonResult, setJsonResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');

  // Real PDF text extraction using pdf.js
  const extractPDFText = parsePDF;

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    
    if (!file) return;
    
    if (file.type !== 'application/pdf') {
      setError('Please upload a valid PDF file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      setError('File size must be less than 10MB');
      return;
    }

    setError('');
    setLoading(true);
    setFileName(file.name);
    
    try {
      const result = await extractPDFText(file);
      setJsonResult(result);
    } catch (err) {
      setError('Failed to extract text from PDF. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setJsonResult(null);
    setError('');
    setFileName('');
  };

  return (
    <div className="app" jsx="true">
      <style jsx>{`
        .app {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          padding: 20px;
          width: 100vw;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .header {
          text-align: center;
          margin-bottom: 40px;
          color: white;
        }

        .header h1 {
          font-size: 3rem;
          margin: 0;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }

        .header p {
          font-size: 1.2rem;
          opacity: 0.9;
          margin-top: 10px;
        }

        .main-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .upload-container {
          margin-bottom: 30px;
        }

        .upload-box {
          background: white;
          border-radius: 12px;
          padding: 40px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          border: 2px dashed #ddd;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .upload-box:hover, .upload-box.drag-active {
          border-color: #667eea;
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.3);
        }

        .upload-content h3 {
          color: #333;
          margin: 20px 0 10px;
          font-size: 1.5rem;
        }

        .upload-content p {
          color: #666;
          margin-bottom: 30px;
        }

        .upload-icon {
          color: #667eea;
          margin-bottom: 20px;
        }

        .file-input {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
        }

        .upload-btn {
          background: linear-gradient(45deg, #667eea, #764ba2);
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 25px;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .upload-btn:hover:not(:disabled) {
          transform: scale(1.05);
          box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
        }

        .upload-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .upload-btn.loading {
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        .error-message {
          background: #ffebee;
          color: #c62828;
          padding: 15px;
          border-radius: 8px;
          margin-top: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          border-left: 4px solid #c62828;
        }

        .loading-container {
          background: white;
          border-radius: 12px;
          padding: 40px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid #f3f3f3;
          border-top: 4px solid #667eea;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 20px;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .progress-bar {
          width: 100%;
          height: 6px;
          background: #f0f0f0;
          border-radius: 3px;
          margin-top: 20px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(45deg, #667eea, #764ba2);
          border-radius: 3px;
          animation: progress 2s ease-in-out infinite;
        }

        @keyframes progress {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }

        .result-container {
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          overflow: hidden;
        }

        .result-header {
          background: linear-gradient(45deg, #667eea, #764ba2);
          color: white;
          padding: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .result-header h2 {
          margin: 0;
          font-size: 1.5rem;
        }

        .reset-btn {
          background: rgba(255,255,255,0.2);
          color: white;
          border: 1px solid rgba(255,255,255,0.3);
          padding: 8px 16px;
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .reset-btn:hover {
          background: rgba(255,255,255,0.3);
          transform: scale(1.05);
        }

        .tabs {
          display: flex;
          background: #f8f9fa;
          border-bottom: 1px solid #dee2e6;
          overflow-x: auto;
        }

        .tab {
          background: none;
          border: none;
          padding: 15px 25px;
          cursor: pointer;
          border-bottom: 3px solid transparent;
          transition: all 0.3s ease;
          color: #666;
          font-weight: 500;
        }

        .tab:hover {
          background: rgba(102, 126, 234, 0.1);
          color: #667eea;
        }

        .tab.active {
          color: #667eea;
          border-bottom-color: #667eea;
          background: white;
        }

        .result-content {
          padding: 20px;
        }

        .json-display {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 20px;
          max-height: 400px;
          overflow-y: auto;
        }

        .json-display pre {
          margin: 0;
          font-family: 'Courier New', monospace;
          font-size: 14px;
          line-height: 1.5;
          white-space: pre-wrap;
          word-wrap: break-word;
        }

        @media (max-width: 768px) {
          .app {
            padding: 10px;
          }
          
          .header h1 {
            font-size: 2rem;
          }
          
          .upload-box {
            padding: 20px;
          }
          
          .result-header {
            flex-direction: column;
            gap: 15px;
            align-items: flex-start;
          }
          
          .tabs {
            flex-wrap: wrap;
          }
        }
      `}</style>

      <div className="header">
        <h1>📄 Resume Analyzer</h1>
        <p>Upload your PDF resume and get instant analysis</p>
      </div>

      <div className="main-content">
        {loading ? (
          <LoadingSpinner />
        ) : jsonResult ? (
          <ResultView result={jsonResult} onReset={handleReset} />
        ) : (
          <UploadForm 
            onFileSelect={handleFileSelect} 
            loading={loading} 
            error={error}
          />
        )}
      </div>
    </div>
  );
}

export default App;