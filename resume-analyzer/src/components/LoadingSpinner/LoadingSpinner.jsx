// Loading Component
const LoadingSpinner = () => (
  <div className="loading-container">
    <div className="spinner"></div>
    <p>Extracting text from your resume...</p>
    <div className="progress-bar">
      <div className="progress-fill"></div>
    </div>
  </div>
);

export default LoadingSpinner;