import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useApiConfig } from './ApiConfigContext';
import { 
  Settings, 
  Languages, 
  Binary, 
  Sun, 
  Moon, 
  X, 
  Key, 
  Check, 
  AlertCircle, 
  ExternalLink 
} from 'lucide-react';

export default function Layout({ children }) {
  const { 
    apiKey, 
    setApiKey, 
    apiHost, 
    setApiHost, 
    isLiveMode, 
    setIsLiveMode, 
    theme, 
    toggleTheme 
  } = useApiConfig();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);
  const [tempHost, setTempHost] = useState(apiHost);
  const [saveStatus, setSaveStatus] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setApiKey(tempKey);
    setApiHost(tempHost);
    setSaveStatus(true);
    setTimeout(() => setSaveStatus(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      {/* Header Navigation */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/50 bg-white/75 backdrop-blur-md dark:border-slate-800/50 dark:bg-slate-950/75 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 dark:shadow-indigo-500/5 group-hover:scale-105 transition-transform duration-300">
              <Languages className="h-5.5 w-5.5" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                Lingo<span className="text-indigo-600 dark:text-indigo-400">Craft</span>
              </span>
              <span className="block text-[10px] text-slate-500 dark:text-slate-400 -mt-1 font-semibold tracking-wider uppercase">
                Utility Suite
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-1.5">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive 
                    ? 'bg-indigo-50/80 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'
                }`
              }
            >
              <Languages className="h-4.5 w-4.5" />
              <span>Translator</span>
            </NavLink>
            <NavLink 
              to="/generator" 
              className={({ isActive }) => 
                `flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive 
                    ? 'bg-indigo-50/80 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'
                }`
              }
            >
              <Binary className="h-4.5 w-4.5" />
              <span>String Craftsman</span>
            </NavLink>
          </nav>

          {/* Control Buttons */}
          <div className="flex items-center space-x-2">
            {/* Mode badge for visibility */}
            <div className={`hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
              isLiveMode && apiKey
                ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/5 dark:text-emerald-400'
                : 'bg-amber-500/10 text-amber-600 border-amber-500/20 dark:bg-amber-500/5 dark:text-amber-400'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full mr-1.5 animate-pulse ${
                isLiveMode && apiKey ? 'bg-emerald-500' : 'bg-amber-500'
              }`}></span>
              {isLiveMode && apiKey ? 'RapidAPI Live' : 'Mock Fallback'}
            </div>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2.5 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-800 dark:hover:bg-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-all cursor-pointer"
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Settings Button */}
            <button 
              onClick={() => setIsDrawerOpen(true)}
              className="p-2.5 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-800 dark:hover:bg-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-all relative cursor-pointer"
              title="API settings"
            >
              <Settings className="h-5 w-5" />
              {!apiKey && isLiveMode && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-bounce"></span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Bottom Sticky Mobile Navigation */}
      <nav className="md:hidden sticky bottom-0 z-40 border-t border-slate-200/50 bg-white/90 backdrop-blur-md dark:border-slate-800/50 dark:bg-slate-950/90 flex justify-around py-3 px-4 shadow-xl">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `flex flex-col items-center text-xs font-semibold ${
              isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'
            }`
          }
        >
          <Languages className="h-5 w-5 mb-1" />
          <span>Translator</span>
        </NavLink>
        <NavLink 
          to="/generator" 
          className={({ isActive }) => 
            `flex flex-col items-center text-xs font-semibold ${
              isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'
            }`
          }
        >
          <Binary className="h-5 w-5 mb-1" />
          <span>String Gen</span>
        </NavLink>
      </nav>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-200/40 bg-slate-50 dark:border-slate-900 dark:bg-slate-950/40 text-center text-xs text-slate-400 font-medium tracking-wide">
        <p>LingoCraft © 2026. Premium AI-Powered Workspace Utility Suite.</p>
      </footer>

      {/* Settings Drawer / Modal Overlay */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setIsDrawerOpen(false)}
          ></div>

          {/* Sliding Panel */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md transform transition-all duration-300 ease-in-out bg-white dark:bg-slate-950 shadow-2xl flex flex-col border-l border-slate-200 dark:border-slate-900">
              
              {/* Drawer Header */}
              <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-900 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Key className="h-5 w-5 text-indigo-500" />
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">RapidAPI Settings</h2>
                </div>
                <button 
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                
                {/* Warning Alert if Mode live but key missing */}
                {isLiveMode && !apiKey && (
                  <div className="p-4 rounded-xl border border-red-200/50 bg-red-500/10 text-red-600 dark:border-red-950/30 dark:bg-red-500/5 dark:text-red-400 flex items-start space-x-3 text-xs leading-5">
                    <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">Key Missing!</span> You've enabled Live Mode but haven't provided a RapidAPI key. Please enter a key or switch back to Mock mode.
                    </div>
                  </div>
                )}

                {/* API Toggle (Live vs Mock) */}
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-900 dark:text-slate-100">Translation Mode</label>
                  <div className="grid grid-cols-2 gap-2 bg-slate-100 dark:bg-slate-900/60 p-1.5 rounded-xl border border-slate-200/50 dark:border-slate-900">
                    <button
                      onClick={() => setIsLiveMode(false)}
                      className={`py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        !isLiveMode 
                          ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-800 dark:text-indigo-400' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                      }`}
                    >
                      Mock Mode
                    </button>
                    <button
                      onClick={() => setIsLiveMode(true)}
                      className={`py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        isLiveMode 
                          ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-800 dark:text-indigo-400' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                      }`}
                    >
                      RapidAPI Live
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-4">
                    {isLiveMode 
                      ? 'Live Mode will make real HTTP requests to the RapidAPI Translate endpoint.' 
                      : 'Mock Mode uses a predefined database of translations. Instant results with no credit quota limits.'
                    }
                  </p>
                </div>

                {/* Form Inputs */}
                <form onSubmit={handleSave} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
                      <span>X-RapidAPI-Key</span>
                      <a 
                        href="https://rapidapi.com/googlecloud/api/google-translate1" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-indigo-500 hover:underline text-[11px] flex items-center space-x-0.5"
                      >
                        <span>Get Key</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </label>
                    <input 
                      type="password"
                      placeholder="e.g. 5d5a7d65b7msh1390df031c2602fp1..."
                      value={tempKey}
                      onChange={(e) => setTempKey(e.target.value)}
                      disabled={!isLiveMode}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900/40 dark:focus:ring-indigo-400 dark:text-white disabled:opacity-50 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-900 dark:text-slate-100">X-RapidAPI-Host</label>
                    <input 
                      type="text"
                      placeholder="google-translate1.p.rapidapi.com"
                      value={tempHost}
                      onChange={(e) => setTempHost(e.target.value)}
                      disabled={!isLiveMode}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900/40 dark:focus:ring-indigo-400 dark:text-white disabled:opacity-50 transition-all"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={!isLiveMode && tempKey === apiKey && tempHost === apiHost}
                    className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-600/20 dark:shadow-none hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 disabled:hover:scale-100"
                  >
                    {saveStatus ? (
                      <>
                        <Check className="h-4.5 w-4.5" />
                        <span>Configuration Saved</span>
                      </>
                    ) : (
                      <span>Apply Config</span>
                    )}
                  </button>
                </form>

                {/* API Info panel */}
                <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/20 space-y-3.5 text-xs text-slate-500 dark:text-slate-400 leading-5">
                  <h3 className="font-bold text-slate-900 dark:text-slate-200">API Documentation</h3>
                  <p>
                    This utility suite is optimized for the <span className="font-semibold text-indigo-500">Google Translate API</span> hosted on RapidAPI (endpoint: <code className="px-1.5 py-0.5 rounded bg-slate-200/50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono">/language/translate/v2</code>).
                  </p>
                  <ol className="list-decimal pl-4 space-y-1">
                    <li>Create a RapidAPI account.</li>
                    <li>Subscribe to Google Translate API (free tiers available).</li>
                    <li>Copy your API key and paste it above.</li>
                  </ol>
                </div>

              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
