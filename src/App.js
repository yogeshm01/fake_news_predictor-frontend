import React, { useState } from 'react';

function App() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCheckNews = async () => {
    setLoading(true);
    setResult('');
    try {
      const response = await fetch('https://fake-news-predictor-backend-owwl.onrender.com/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText }),
      });
      const data = await response.json();
      setResult(data.prediction);
    } catch (error) {
      setResult('Error: Could not connect to backend');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">📰 Fake News Detector</h2>
        <textarea
          className="w-full rounded-lg border border-gray-300 p-4 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          placeholder="Paste a news headline or article here…"
        />
        <button 
          onClick={handleCheckNews} 
          disabled={loading || !inputText.trim()}
          className={`w-full py-2 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 transition ${loading || !inputText.trim() ? 'opacity-60 cursor-not-allowed' : ''}`}
        >
          {loading ? 'Checking...' : 'Check News'}
        </button>
        {result && (
          <div className={`mt-6 p-4 rounded-lg text-center font-bold text-xl 
            ${result === 'FAKE' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            Result: {result}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
