import React, { createContext, useContext, useState, useEffect } from 'react';

const ApiConfigContext = createContext();

export const useApiConfig = () => useContext(ApiConfigContext);

const MOCK_DICT = {
  // English to Spanish
  'es': {
    'hello': 'hola',
    'world': 'mundo',
    'good morning': 'buenos días',
    'thank you': 'gracias',
    'how are you?': '¿cómo estás?',
    'i love coding': 'me encanta programar',
    'react is awesome': 'react es fantástico',
    'goodbye': 'adiós',
    'welcome': 'bienvenido',
    'yes': 'sí',
    'no': 'no',
    'please': 'por favor',
    'friend': 'amigo',
  },
  // English to French
  'fr': {
    'hello': 'bonjour',
    'world': 'monde',
    'good morning': 'bonjour',
    'thank you': 'merci',
    'how are you?': 'comment ça va?',
    'i love coding': "j'adore coder",
    'react is awesome': 'react est génial',
    'goodbye': 'au revoir',
    'welcome': 'bienvenue',
    'yes': 'oui',
    'no': 'non',
    'please': "s'il vous plaît",
    'friend': 'ami',
  },
  // English to German
  'de': {
    'hello': 'hallo',
    'world': 'welt',
    'good morning': 'guten morgen',
    'thank you': 'danke',
    'how are you?': 'wie geht es dir?',
    'i love coding': 'ich liebe das codieren',
    'react is awesome': 'react ist großartig',
    'goodbye': 'auf wiedersehen',
    'welcome': 'willkommen',
    'yes': 'ja',
    'no': 'nein',
    'please': 'bitte',
    'friend': 'freund',
  },
  // English to Hindi
  'hi': {
    'hello': 'नमस्ते (Namaste)',
    'world': 'दुनिया (Duniya)',
    'good morning': 'शुभ प्रभात (Shubh Prabhat)',
    'thank you': 'धन्यवाद (Dhanyavaad)',
    'how are you?': 'आप कैसे हैं? (Aap kaise hain?)',
    'i love coding': 'मुझे कोडिंग पसंद है (Mujhe coding pasand hai)',
    'react is awesome': 'रिएक्ट बहुत बढ़िया है (React bahut badhiya hai)',
    'goodbye': 'अलविदा (Alvida)',
    'welcome': 'स्वागत है (Swagat hai)',
    'yes': 'हाँ (Haan)',
    'no': 'नहीं (Nahi)',
    'please': 'कृपया (Kripya)',
    'friend': 'दोस्त (Dost)',
  },
  // English to Japanese
  'ja': {
    'hello': 'こんにちは (Konnichiwa)',
    'world': '世界 (Sekai)',
    'good morning': 'おはようございます (Ohayou gozaimasu)',
    'thank you': 'ありがとうございます (Arigatou gozaimasu)',
    'how are you?': 'お元気ですか？ (Ogenki desu ka?)',
    'i love coding': 'コーディングが大好きです (Kōdingu ga daisuki desu)',
    'react is awesome': 'Reactは素晴らしいです (React wa subarashii desu)',
    'goodbye': 'さようなら (Sayounara)',
    'welcome': 'ようこそ (Youkoso)',
    'yes': 'はい (Hai)',
    'no': 'いいえ (Iie)',
    'please': 'お願いします (Onegai shimasu)',
    'friend': '友達 (Tomodachi)',
  },
  // English to Chinese Simplified
  'zh': {
    'hello': '你好 (Nǐ hǎo)',
    'world': '世界 (Shìjiè)',
    'good morning': '早上好 (Zǎoshang hǎo)',
    'thank you': '谢谢 (Xièxiè)',
    'how are you?': '你好吗？ (Nǐ hǎo ma?)',
    'i love coding': '我喜欢写代码 (Wǒ xǐhuān xiě dàimǎ)',
    'react is awesome': 'React 太棒了 (React tài bàng le)',
    'goodbye': '再见 (Zàijiàn)',
    'welcome': '欢迎 (Huānyíng)',
    'yes': '是的 (Shì de)',
    'no': '不 (Bù)',
    'please': '请 (Qǐng)',
    'friend': '朋友 (Péngyǒu)',
  },
  // English to Italian
  'it': {
    'hello': 'ciao',
    'world': 'mondo',
    'good morning': 'buongiorno',
    'thank you': 'grazie',
    'how are you?': 'come stai?',
    'i love coding': 'adoro programmare',
    'react is awesome': 'react è fantastico',
    'goodbye': 'arrivederci',
    'welcome': 'benvenuto',
    'yes': 'sì',
    'no': 'no',
    'please': 'per favore',
    'friend': 'amico',
  }
};

export const ApiConfigProvider = ({ children }) => {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('lingocraft_api_key') || '');
  const [apiHost, setApiHost] = useState(() => localStorage.getItem('lingocraft_api_host') || 'google-translate1.p.rapidapi.com');
  const [isLiveMode, setIsLiveMode] = useState(() => {
    const saved = localStorage.getItem('lingocraft_is_live_mode');
    return saved ? JSON.parse(saved) : false;
  });
  const [theme, setTheme] = useState(() => localStorage.getItem('lingocraft_theme') || 'dark');

  // Save config changes
  useEffect(() => {
    localStorage.setItem('lingocraft_api_key', apiKey);
  }, [apiKey]);

  useEffect(() => {
    localStorage.setItem('lingocraft_api_host', apiHost);
  }, [apiHost]);

  useEffect(() => {
    localStorage.setItem('lingocraft_is_live_mode', JSON.stringify(isLiveMode));
  }, [isLiveMode]);

  useEffect(() => {
    localStorage.setItem('lingocraft_theme', theme);
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const mockTranslate = (text, targetLang) => {
    const cleanText = text.trim().toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "");
    
    // Check full phrase match
    const langDict = MOCK_DICT[targetLang] || MOCK_DICT['es'];
    if (langDict[cleanText]) {
      return langDict[cleanText];
    }

    // Word-by-word translate fallback
    const words = text.split(/\s+/);
    const translatedWords = words.map(word => {
      const cleanWord = word.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "");
      const match = langDict[cleanWord];
      if (match) return match;

      // If no match, we create a pseudo-translation with accented chars depending on lang
      if (targetLang === 'es' || targetLang === 'it') {
        return word.endsWith('s') ? word + 'os' : word + 'o';
      } else if (targetLang === 'fr') {
        return 'le ' + word + 'e';
      } else if (targetLang === 'de') {
        return 'das ' + word + 'en';
      } else if (targetLang === 'ja') {
        return word + 'です';
      } else if (targetLang === 'zh') {
        return word + '文';
      } else if (targetLang === 'hi') {
        return word + ' जी';
      }
      return word + 'ix';
    });

    return translatedWords.join(' ') + ' [Mock Translation]';
  };

  const translateText = async (text, targetLang) => {
    if (!text || text.trim() === '') return '';

    if (!isLiveMode || !apiKey) {
      // Simulate network delay for mock mode
      await new Promise(resolve => setTimeout(resolve, 800));
      return mockTranslate(text, targetLang);
    }

    try {
      // Let's call the Google Translate API from RapidAPI
      const url = `https://${apiHost}/language/translate/v2`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          'X-RapidAPI-Key': apiKey,
          'X-RapidAPI-Host': apiHost
        },
        body: new URLSearchParams({
          q: text,
          target: targetLang,
          source: 'en'
        })
      });

      if (!response.ok) {
        throw new Error(`API returned status ${response.status}`);
      }

      const data = await response.json();
      // Parse response depending on expected structure: google-translate v2 returns:
      // data: { translations: [ { translatedText: "..." } ] }
      if (data && data.data && data.data.translations && data.data.translations[0]) {
        return data.data.translations[0].translatedText;
      } else if (data && data.translations && data.translations[0]) {
        return data.translations[0].translatedText;
      } else if (data && data.translatedText) {
        return data.translatedText;
      }
      
      throw new Error('Unexpected translation response format');
    } catch (error) {
      console.error('RapidAPI Error:', error);
      throw error;
    }
  };

  return (
    <ApiConfigContext.Provider value={{
      apiKey,
      setApiKey,
      apiHost,
      setApiHost,
      isLiveMode,
      setIsLiveMode,
      theme,
      toggleTheme,
      translateText
    }}>
      {children}
    </ApiConfigContext.Provider>
  );
};
