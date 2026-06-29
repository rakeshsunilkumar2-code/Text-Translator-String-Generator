import React, { useState, useEffect, useCallback } from 'react';
import { 
  Play, 
  Pause, 
  Copy, 
  Trash2, 
  RefreshCw, 
  Check, 
  Sliders, 
  History, 
  Sparkles,
  Clipboard,
  Clock
} from 'lucide-react';

export default function StringGenerator() {
  // Config state
  const [length, setLength] = useState(16);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [prefix, setPrefix] = useState('');
  const [suffix, setSuffix] = useState('');

  // App output & history state
  const [currentString, setCurrentString] = useState('');
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('lingocraft_string_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Timer state
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [timerDuration, setTimerDuration] = useState(3); // in seconds
  const [timeLeft, setTimeLeft] = useState(timerDuration);

  // Memoized String Generator Logic (useCallback)
  const generateString = useCallback(() => {
    let charset = '';
    if (includeUpper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeLower) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (includeNumbers) charset += '0123456789';
    if (includeSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (charset === '') {
      setCurrentString('Please select at least one character set.');
      return;
    }

    let result = '';
    const charsetLength = charset.length;
    for (let i = 0; i < length; i++) {
      result += charset.charAt(Math.floor(Math.random() * charsetLength));
    }

    const finalString = `${prefix}${result}${suffix}`;
    setCurrentString(finalString);

    // Update history
    setHistory((prevHistory) => {
      const updated = [
        { id: Date.now(), value: finalString, timestamp: new Date().toLocaleTimeString() },
        ...prevHistory
      ].slice(0, 10); // keep last 10
      localStorage.setItem('lingocraft_string_history', JSON.stringify(updated));
      return updated;
    });
  }, [length, includeUpper, includeLower, includeNumbers, includeSymbols, prefix, suffix]);

  // Effect to generate initial string on mount and on option changes (useEffect)
  useEffect(() => {
    generateString();
  }, [length, includeUpper, includeLower, includeNumbers, includeSymbols, prefix, suffix]);

  // Effect to handle the auto-generation timer (useEffect)
  useEffect(() => {
    if (!isTimerActive) return;

    setTimeLeft(timerDuration);
    
    // Timer interval countdown for UI feedback
    const countdownId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          generateString();
          return timerDuration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdownId);
  }, [isTimerActive, timerDuration, generateString]);

  const handleCopy = async (text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const deleteHistoryItem = (id) => {
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);
    localStorage.setItem('lingocraft_string_history', JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('lingocraft_string_history');
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/5 dark:text-indigo-400 text-xs font-semibold border border-indigo-500/10">
          <Clock className="h-3.5 w-3.5" />
          <span>Interactive String Lab</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
          StringCraft <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">Generator</span>
        </h1>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium">
          Generate secure random tokens, passwords, or placeholders with instant auto-timer regeneration and history logs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Configurations Panel */}
        <div className="lg:col-span-1 border border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950 p-6 rounded-2xl shadow-xl shadow-slate-100/50 dark:shadow-none space-y-6">
          <div className="flex items-center space-x-2 pb-4 border-b border-slate-100 dark:border-slate-900">
            <Sliders className="h-5 w-5 text-indigo-500" />
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Parameters</h2>
          </div>

          {/* Length Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm font-bold text-slate-700 dark:text-slate-300">
              <span>Length</span>
              <span className="text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded text-xs">
                {length} chars
              </span>
            </div>
            <input 
              type="range" 
              min="4" 
              max="64" 
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-100 dark:bg-slate-900 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          {/* Character Options */}
          <div className="space-y-3">
            <span className="text-sm font-bold text-slate-700 dark:text-slate-300 block">Include Characters</span>
            
            <label className="flex items-center space-x-3 text-sm font-semibold text-slate-600 dark:text-slate-400 cursor-pointer hover:text-slate-900 dark:hover:text-slate-200">
              <input 
                type="checkbox" 
                checked={includeUpper}
                onChange={(e) => setIncludeUpper(e.target.checked)}
                className="h-4.5 w-4.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
              />
              <span>Uppercase (A-Z)</span>
            </label>

            <label className="flex items-center space-x-3 text-sm font-semibold text-slate-600 dark:text-slate-400 cursor-pointer hover:text-slate-900 dark:hover:text-slate-200">
              <input 
                type="checkbox" 
                checked={includeLower}
                onChange={(e) => setIncludeLower(e.target.checked)}
                className="h-4.5 w-4.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
              />
              <span>Lowercase (a-z)</span>
            </label>

            <label className="flex items-center space-x-3 text-sm font-semibold text-slate-600 dark:text-slate-400 cursor-pointer hover:text-slate-900 dark:hover:text-slate-200">
              <input 
                type="checkbox" 
                checked={includeNumbers}
                onChange={(e) => setIncludeNumbers(e.target.checked)}
                className="h-4.5 w-4.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
              />
              <span>Numbers (0-9)</span>
            </label>

            <label className="flex items-center space-x-3 text-sm font-semibold text-slate-600 dark:text-slate-400 cursor-pointer hover:text-slate-900 dark:hover:text-slate-200">
              <input 
                type="checkbox" 
                checked={includeSymbols}
                onChange={(e) => setIncludeSymbols(e.target.checked)}
                className="h-4.5 w-4.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
              />
              <span>Symbols (!@#$...)</span>
            </label>
          </div>

          {/* Affixes */}
          <div className="space-y-4 pt-2">
            <span className="text-sm font-bold text-slate-700 dark:text-slate-300 block">Affixes</span>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Prefix</label>
                <input 
                  type="text" 
                  placeholder="e.g. KEY-"
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Suffix</label>
                <input 
                  type="text" 
                  placeholder="e.g. -DEV"
                  value={suffix}
                  onChange={(e) => setSuffix(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Output & Timer Panel */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main output card */}
          <div className="border border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950 p-6 rounded-2xl shadow-xl shadow-slate-100/50 dark:shadow-none space-y-6">
            
            {/* Output Display */}
            <div className="relative border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/20 rounded-xl p-5 min-h-[96px] flex items-center justify-center">
              <span className="font-mono text-base sm:text-lg md:text-xl font-bold break-all text-slate-800 dark:text-slate-100 select-all pr-12 text-center">
                {currentString}
              </span>
              
              <div className="absolute right-3 bottom-3 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 flex space-x-1">
                <button
                  onClick={() => handleCopy(currentString)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all cursor-pointer"
                  title="Copy string"
                >
                  {copied ? <Check className="h-5 w-5 text-emerald-500" /> : <Clipboard className="h-5 w-5" />}
                </button>
                <button
                  onClick={generateString}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all cursor-pointer"
                  title="Force regenerate"
                >
                  <RefreshCw className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Timer controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-slate-100 dark:border-slate-900 pt-5 gap-4">
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsTimerActive(!isTimerActive)}
                  className={`py-2 px-4 rounded-xl font-bold text-sm shadow-md transition-all flex items-center space-x-2 cursor-pointer ${
                    isTimerActive
                      ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/10'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/10 dark:shadow-none'
                  }`}
                >
                  {isTimerActive ? (
                    <>
                      <Pause className="h-4.5 w-4.5" />
                      <span>Stop Timer</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4.5 w-4.5" />
                      <span>Start Auto-Gen</span>
                    </>
                  )}
                </button>

                {isTimerActive && (
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center space-x-1 animate-pulse">
                    <span>Regenerating in {timeLeft}s</span>
                  </span>
                )}
              </div>

              {/* Timer Duration Config */}
              <div className="flex items-center space-x-3">
                <span className="text-xs font-bold text-slate-400">Interval:</span>
                <input 
                  type="range"
                  min="1"
                  max="10"
                  value={timerDuration}
                  onChange={(e) => setTimerDuration(parseInt(e.target.value))}
                  disabled={isTimerActive}
                  className="w-24 h-1.5 bg-slate-100 dark:bg-slate-900 rounded-lg appearance-none cursor-pointer accent-indigo-500 disabled:opacity-50"
                />
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400 w-12 text-right">
                  {timerDuration}s
                </span>
              </div>

            </div>

          </div>

          {/* History Panel */}
          <div className="border border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950 p-6 rounded-2xl shadow-xl shadow-slate-100/50 dark:shadow-none space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-900">
              <div className="flex items-center space-x-2">
                <History className="h-5 w-5 text-indigo-500" />
                <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Recent History</h2>
              </div>
              {history.length > 0 && (
                <button
                  onClick={clearHistory}
                  className="text-xs font-bold text-rose-500 hover:text-rose-600 transition-colors flex items-center space-x-1 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Clear Log</span>
                </button>
              )}
            </div>

            {history.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-900 text-slate-400 font-bold">
                      <th className="py-2.5">Time</th>
                      <th className="py-2.5">Generated String</th>
                      <th className="py-2.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((item) => (
                      <tr key={item.id} className="border-b border-slate-50 dark:border-slate-900/50 hover:bg-slate-50/50 dark:hover:bg-slate-900/10 text-slate-600 dark:text-slate-300 font-medium">
                        <td className="py-2 text-[11px] font-mono text-slate-400">{item.timestamp}</td>
                        <td className="py-2 font-mono break-all max-w-[200px] sm:max-w-xs">{item.value}</td>
                        <td className="py-2 text-right space-x-1">
                          <button
                            onClick={() => navigator.clipboard.writeText(item.value)}
                            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer inline-flex"
                            title="Copy string"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => deleteHistoryItem(item.id)}
                            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400 hover:text-rose-600 cursor-pointer inline-flex"
                            title="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-6 text-slate-400 text-xs font-semibold">
                No history entries yet. Generate strings to log them here.
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
