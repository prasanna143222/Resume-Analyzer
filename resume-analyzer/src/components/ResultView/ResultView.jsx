// ResultView Component
import { useState } from 'react';

const ResultView = ({ result, onReset }) => {
  const [activeTab, setActiveTab] = useState('raw');

  const formatContent = (content) => {
    // Basic parsing to create sections
    const sections = {
      contact: extractSection(content, ['email', 'phone', 'address', 'linkedin']),
      summary: extractSection(content, ['summary', 'objective', 'about']),
      experience: extractSection(content, ['experience', 'work', 'employment']),
      education: extractSection(content, ['education', 'degree', 'university', 'college']),
      skills: extractSection(content, ['skills', 'technologies', 'competencies']),
      raw: content
    };
    return sections;
  };

  const extractSection = (text, keywords) => {
    const lines = text.split('\n');
    const relevantLines = [];
    let capturing = false;
    
    for (let line of lines) {
      const lowerLine = line.toLowerCase();
      if (keywords.some(keyword => lowerLine.includes(keyword))) {
        capturing = true;
      }
      if (capturing) {
        relevantLines.push(line);
        if (line.trim() === '' && relevantLines.length > 5) {
          break;
        }
      }
    }

    return relevantLines.join('\n') || 'No relevant information found';
  };

  const formattedResult = formatContent(result.content);

  return (
    <div className="result-container">
      <div className="result-header">
        <h2>📊 Analysis Results</h2>
        <button onClick={onReset} className="reset-btn">
          Upload New Resume
        </button>
      </div>
      
      <div className="tabs">
        {Object.keys(formattedResult).map(tab => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="result-content">
        <div className="json-display">
          <pre>{JSON.stringify({ [activeTab]: formattedResult[activeTab] }, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
};

export default ResultView