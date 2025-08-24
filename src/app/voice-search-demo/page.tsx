'use client';

import React, { useState } from 'react';
import VoiceSearch from '@/components/VoiceSearch';

const VoiceSearchDemo = () => {
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [currentTranscript, setCurrentTranscript] = useState('');

  const handleTranscript = (transcript: string) => {
    setCurrentTranscript(transcript);
    if (transcript.trim()) {
      setSearchResults(prev => [transcript, ...prev.slice(0, 9)]);
    }
  };

  const exampleQueries = [
    "Find houses in Kathmandu",
    "Show me properties under 50 lakhs",
    "Search for land in Pokhara",
    "Properties for sale in Lalitpur",
    "Houses with 3 bedrooms",
    "Commercial properties in Biratnagar",
    "Properties near schools",
    "New construction projects",
    "Properties with parking",
    "Houses with garden"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">
            🎤 Voice Search Demo
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Experience the future of property search with voice commands. 
            Simply speak your requirements and find properties instantly.
          </p>
        </div>

        {/* Voice Search Component */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold text-slate-800 mb-6 text-center">
            Try Voice Search
          </h2>
          
          <VoiceSearch
            onTranscript={handleTranscript}
            placeholder="Say something like 'Find houses in Kathmandu'..."
            className="w-full"
          />

          {currentTranscript && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Current transcript:</strong> {currentTranscript}
              </p>
            </div>
          )}
        </div>

        {/* Troubleshooting Section */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-amber-800 mb-3">
            🔧 Troubleshooting Voice Search
          </h3>
          <div className="space-y-3 text-sm text-amber-700">
            <div>
              <p className="font-medium">If voice search is not working:</p>
              <ol className="list-decimal list-inside space-y-1 ml-4">
                <li>Make sure you're using Chrome, Edge, or Safari</li>
                <li>Check that your microphone is working and not muted</li>
                <li>Allow microphone access when prompted</li>
                <li>Click the 🐛 debug button for more info</li>
                <li>Try refreshing the page if issues persist</li>
              </ol>
            </div>
            <div>
              <p className="font-medium">Browser Compatibility:</p>
              <ul className="list-disc list-inside ml-4">
                <li>✅ Chrome (recommended)</li>
                <li>✅ Edge</li>
                <li>⚠️ Safari (iOS 14.5+)</li>
                <li>❌ Firefox (limited support)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Example Queries */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-xl font-semibold text-slate-800 mb-4">
            💡 Example Voice Commands
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {exampleQueries.map((query, index) => (
              <div
                key={index}
                className="p-3 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer"
                onClick={() => setCurrentTranscript(query)}
              >
                <p className="text-sm text-slate-700">{query}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Search History */}
        {searchResults.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">
              📝 Recent Voice Searches
            </h3>
            <div className="space-y-2">
              {searchResults.map((result, index) => (
                <div
                  key={index}
                  className="p-3 bg-slate-50 rounded-lg border border-slate-200"
                >
                  <p className="text-sm text-slate-700">{result}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {new Date().toLocaleTimeString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mt-8">
          <h3 className="text-xl font-semibold text-slate-800 mb-6 text-center">
            ✨ Voice Search Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-lime-100 rounded-full flex items-center justify-center mx-auto mb-4">
                🎯
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Natural Language</h4>
              <p className="text-sm text-slate-600">
                Speak naturally as you would to a person
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                ⚡
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Real-time</h4>
              <p className="text-sm text-slate-600">
                See your words appear as you speak
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                🌐
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Multi-language</h4>
              <p className="text-sm text-slate-600">
                Supports multiple languages and accents
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceSearchDemo; 