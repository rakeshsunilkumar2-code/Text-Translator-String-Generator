import React, { useState, useEffect } from 'react';
import { useApiConfig } from '../components/ApiConfigContext';
import { 
  Volume2, 
  Copy, 
  Trash2, 
  RefreshCw, 
  Check, 
  AlertTriangle, 
  Languages, 
  ArrowRightLeft,
  Sparkles
} from 'lucide-react';

const LANGUAGES = [
  { code: 'es', name: 'Spanish (Español)', voice: 'es-ES' },
  { code: 'fr', name: 'French (Français)', voice: 'fr-FR' },
  { code: 'de', name: 'German (Deutsch)', voice: 'de-DE' },
  { code: 'hi', name: 'Hindi (हिन्दी)', voice: 'hi-IN' },
  { code: 'it', name: 'Italian (Italiano)', voice: 'it-IT' },
  { code: 'ja', name: 'Japanese (日本語)', voice: 'ja-JP' },
  { code: 'zh', name: 'Chinese (Simplified)', voice: 'zh-CN' }
];

export default function Translator() {
  const { translateText, isLiveMode, apiKey } = useApiConfig();
  
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [targetLang, setTargetLang] = useState('es');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [copiedInput, setCopiedInput] = useState(false);
  const [copiedOutput, setCopiedOutput] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const handleTranslate = async () => {
    if (!inputText || inputText.trim() === '') {
      setOutputText('');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    try {
      const translated = await translateText(inputText, targetLang);
      setOutputText(translated);
    } catch (err) {
      setError(err.message || 'An error occurred during translation. Check your network or RapidAPI credentials.');
      setOutputText('');
    } finally {
      setIsLoading(false);
    }
  };

  // Trigger translation when language changes (if input exists)
  useEffect(() => {
    if (inputText.trim() !== '') {
      const delayDebounce = setTimeout(() => {
        handleTranslate();
      }, 500); // 500ms debounce
      return () => clearTimeout(delayDebounce);
    }
  }, [targetLang]);

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setError(null);
  };

  const copyToClipboard = async (text, setCopied) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const speakText = (text, langCode) => {
    if (!text) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const selectedLang = LANGUAGES.find(l => l.code === langCode);
    
    if (selectedLang) {
      utterance.lang = selectedLang.voice;
      // Try to find a matching voice on the system
      const voices = window.speechSynthesis.getVoices();
      const matchVoice = voices.find(v => v.lang.startsWith(selectedLang.code));
      if (matchVoice) {
        utterance.voice = matchVoice;
      }
    }

    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Cancel speaking on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Page Title Section */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/5 dark:text-indigo-400 text-xs font-semibold border border-indigo-500/10">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Real-time Language Hub</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
          LingoFlex <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">Translator</span>
        </h1>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium">
          Input your English text, choose your favorite target language, and generate highly accurate translations via RapidAPI.
        </p>
      </div>

      {/* Main Grid container */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        
        {/* Source Text Container (English) */}
        <div className="flex flex-col border border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950 rounded-2xl overflow-hidden shadow-xl shadow-slate-100/50 dark:shadow-none transition-all duration-300">
          {/* Panel Header */}
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-900 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/10">
            <div className="flex items-center space-x-2.5">
              <span className="flex h-2.5 w-2.5 rounded-full bg-indigo-500"></span>
              <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200">English (Source)</h2>
            </div>
            <div className="text-[11px] font-bold text-slate-400">
              {inputText.length} / 2000 chars
            </div>
          </div>
          {/* Panel Body */}
          <div className="flex-1 p-5 relative">
            <textarea
              placeholder="Type or paste English text to translate..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value.slice(0, 2000))}
              className="w-full h-48 sm:h-60 bg-transparent resize-none text-slate-900 dark:text-white placeholder-slate-400 border-none outline-none focus:ring-0 text-sm sm:text-base leading-relaxed"
            />
            {inputText && (
              <button 
                onClick={handleClear}
                className="absolute top-5 right-5 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                title="Clear input"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
          {/* Panel Footer */}
          <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/10 flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <button
                onClick={() => copyToClipboard(inputText, setCopiedInput)}
                disabled={!inputText}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 disabled:opacity-30 cursor-pointer"
                title="Copy to clipboard"
              >
                {copiedInput ? <Check className="h-4.5 w-4.5 text-emerald-500" /> : <Copy className="h-4.5 w-4.5" />}
              </button>
              <button
                onClick={() => speakText(inputText, 'en')}
                disabled={!inputText}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 disabled:opacity-30 cursor-pointer"
                title="Listen source"
              >
                <Volume2 className="h-4.5 w-4.5" />
              </button>
            </div>
            <button
              onClick={handleTranslate}
              disabled={isLoading || !inputText.trim()}
              className="py-2 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-600/15 dark:shadow-none hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center space-x-2 cursor-pointer disabled:opacity-40 disabled:hover:scale-100"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Translating...</span>
                </>
              ) : (
                <>
                  <ArrowRightLeft className="h-4 w-4" />
                  <span>Translate</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Target Text Container */}
        <div className="flex flex-col border border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950 rounded-2xl overflow-hidden shadow-xl shadow-slate-100/50 dark:shadow-none transition-all duration-300">
          {/* Panel Header */}
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-900 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/10">
            <div className="flex items-center space-x-2">
              <Languages className="h-4 w-4 text-indigo-500" />
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="bg-transparent border-none outline-none text-slate-800 dark:text-slate-100 font-bold text-sm focus:ring-0 cursor-pointer py-1.5"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code} className="dark:bg-slate-950 dark:text-slate-100 font-medium">
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>
            {outputText && (
              <span className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full border uppercase ${
                outputText.includes('[Mock Translation]')
                  ? 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                  : 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'
              }`}>
                {outputText.includes('[Mock Translation]') ? 'Mocked' : 'Live'}
              </span>
            )}
          </div>

          {/* Panel Body */}
          <div className="flex-1 p-5 relative min-h-[192px] sm:min-h-[240px]">
            {isLoading ? (
              <div className="space-y-3 animate-pulse pt-2">
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div>
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6"></div>
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-2/3"></div>
              </div>
            ) : error ? (
              <div className="p-4 rounded-xl border border-red-200/50 bg-red-500/10 text-red-600 dark:border-red-950/30 dark:bg-red-500/5 dark:text-red-400 flex items-start space-x-3 text-xs sm:text-sm leading-5">
                <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block mb-1">Translation Error</span>
                  <p>{error}</p>
                </div>
              </div>
            ) : outputText ? (
              <p className="text-slate-900 dark:text-white text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                {outputText.replace(' [Mock Translation]', '')}
              </p>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 text-sm font-medium">
                Translated text will appear here...
              </div>
            )}
          </div>

          {/* Panel Footer */}
          <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/10 flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <button
                onClick={() => copyToClipboard(outputText.replace(' [Mock Translation]', ''), setCopiedOutput)}
                disabled={!outputText}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 disabled:opacity-30 cursor-pointer"
                title="Copy to clipboard"
              >
                {copiedOutput ? <Check className="h-4.5 w-4.5 text-emerald-500" /> : <Copy className="h-4.5 w-4.5" />}
              </button>
              <button
                onClick={() => speakText(outputText.replace(' [Mock Translation]', ''), targetLang)}
                disabled={!outputText}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 disabled:opacity-30 cursor-pointer"
                title="Listen translation"
              >
                <Volume2 className="h-4.5 w-4.5" />
              </button>
            </div>
            <div className="text-[11px] font-semibold text-slate-400">
              Target code: <code className="bg-slate-200/50 dark:bg-slate-800 px-1 py-0.5 rounded text-slate-700 dark:text-slate-300">{targetLang}</code>
            </div>
          </div>
        </div>

      </div>

      {/* Info Warning Card if live mode toggle is on but no key is saved */}
      {isLiveMode && !apiKey && (
        <div className="p-4 rounded-xl border border-amber-200/60 bg-amber-500/10 text-amber-800 dark:border-amber-950/20 dark:bg-amber-500/5 dark:text-amber-400 flex items-center justify-between text-xs sm:text-sm font-semibold max-w-3xl mx-auto">
          <div className="flex items-center space-x-2.5">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <span>Currently using Mock mode because the RapidAPI key is unconfigured.</span>
          </div>
        </div>
      )}
    </div>
  );
}
