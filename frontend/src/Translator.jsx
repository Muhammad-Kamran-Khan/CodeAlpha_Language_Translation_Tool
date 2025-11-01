import React, { useState, useCallback } from 'react';

// Comprehensive list of languages supported by Google Translate (used by translate-google package)
const languages = [
    { code: 'auto', name: 'Auto Detect (Source Only)' },
    { code: 'af', name: 'Afrikaans' },
    { code: 'sq', name: 'Albanian' },
    { code: 'am', name: 'Amharic' },
    { code: 'ar', name: 'Arabic' },
    { code: 'hy', name: 'Armenian' },
    { code: 'az', name: 'Azerbaijani' },
    { code: 'eu', name: 'Basque' },
    { code: 'be', name: 'Belarusian' },
    { code: 'bn', name: 'Bengali' },
    { code: 'bs', name: 'Bosnian' },
    { code: 'bg', name: 'Bulgarian' },
    { code: 'ca', name: 'Catalan' },
    { code: 'ceb', name: 'Cebuano' },
    { code: 'ny', name: 'Chichewa' },
    // --- CORRECTION HERE: Using explicit 'zh-CN' and 'zh-TW' to resolve 'zh' unsupported error ---
    { code: 'zh-CN', name: 'Chinese (Simplified)' },
    { code: 'zh-TW', name: 'Chinese (Traditional)' },
    // ---------------------------------------------------------------------------------------------
    { code: 'co', name: 'Corsican' },
    { code: 'hr', name: 'Croatian' },
    { code: 'cs', name: 'Czech' },
    { code: 'da', name: 'Danish' },
    { code: 'nl', name: 'Dutch' },
    { code: 'en', name: 'English' },
    { code: 'eo', name: 'Esperanto' },
    { code: 'et', name: 'Estonian' },
    { code: 'tl', name: 'Filipino' },
    { code: 'fi', name: 'Finnish' },
    { code: 'fr', name: 'French' },
    { code: 'fy', name: 'Frisian' },
    { code: 'gl', name: 'Galician' },
    { code: 'ka', name: 'Georgian' },
    { code: 'de', name: 'German' },
    { code: 'el', name: 'Greek' },
    { code: 'gu', name: 'Gujarati' },
    { code: 'ht', name: 'Haitian Creole' },
    { code: 'ha', name: 'Hausa' },
    { code: 'haw', name: 'Hawaiian' },
    { code: 'he', name: 'Hebrew' },
    { code: 'hi', name: 'Hindi' },
    { code: 'hmn', name: 'Hmong' },
    { code: 'hu', name: 'Hungarian' },
    { code: 'is', name: 'Icelandic' },
    { code: 'ig', name: 'Igbo' },
    { code: 'id', name: 'Indonesian' },
    { code: 'ga', name: 'Irish' },
    { code: 'it', name: 'Italian' },
    { code: 'ja', name: 'Japanese' },
    { code: 'jv', name: 'Javanese' },
    { code: 'kn', name: 'Kannada' },
    { code: 'kk', name: 'Kazakh' },
    { code: 'km', name: 'Khmer' },
    { code: 'ko', name: 'Korean' },
    { code: 'ku', name: 'Kurdish (Kurmanji)' },
    { code: 'ky', name: 'Kyrgyz' },
    { code: 'lo', name: 'Lao' },
    { code: 'la', name: 'Latin' },
    { code: 'lv', name: 'Latvian' },
    { code: 'lt', name: 'Lithuanian' },
    { code: 'lb', name: 'Luxembourgish' },
    { code: 'mk', name: 'Macedonian' },
    { code: 'mg', name: 'Malagasy' },
    { code: 'ms', name: 'Malay' },
    { code: 'ml', name: 'Malayalam' },
    { code: 'mt', name: 'Maltese' },
    { code: 'mi', name: 'Maori' },
    { code: 'mr', name: 'Marathi' },
    { code: 'mn', name: 'Mongolian' },
    { code: 'my', name: 'Myanmar (Burmese)' },
    { code: 'ne', name: 'Nepali' },
    { code: 'no', name: 'Norwegian' },
    { code: 'ps', name: 'Pashto' },
    { code: 'fa', name: 'Persian' },
    { code: 'pl', name: 'Polish' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'pa', name: 'Punjabi' },
    { code: 'ro', name: 'Romanian' },
    { code: 'ru', name: 'Russian' },
    { code: 'sm', name: 'Samoan' },
    { code: 'gd', name: 'Scots Gaelic' },
    { code: 'sr', name: 'Serbian' },
    { code: 'st', name: 'Sesotho' },
    { code: 'sn', name: 'Shona' },
    { code: 'sd', name: 'Sindhi' },
    { code: 'si', name: 'Sinhala' },
    { code: 'sk', name: 'Slovak' },
    { code: 'sl', name: 'Slovenian' },
    { code: 'so', name: 'Somali' },
    { code: 'es', name: 'Spanish' },
    { code: 'su', name: 'Sundanese' },
    { code: 'sw', name: 'Swahili' },
    { code: 'sv', name: 'Swedish' },
    { code: 'tg', name: 'Tajik' },
    { code: 'ta', name: 'Tamil' },
    { code: 'te', name: 'Telugu' },
    { code: 'th', name: 'Thai' },
    { code: 'tr', name: 'Turkish' },
    { code: 'uk', name: 'Ukrainian' },
    { code: 'ur', name: 'Urdu' },
    { code: 'uz', name: 'Uzbek' },
    { code: 'vi', name: 'Vietnamese' },
    { code: 'cy', name: 'Welsh' },
    { code: 'xh', name: 'Xhosa' },
    { code: 'yi', name: 'Yiddish' },
    { code: 'yo', name: 'Yoruba' },
    { code: 'zu', name: 'Zulu' },
];

const TranslatorApp = () => {
    const [inputText, setInputText] = useState('');
    const [translatedText, setTranslatedText] = useState('');
    const [sourceLang, setSourceLang] = useState('auto');
    const [targetLang, setTargetLang] = useState('en');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [copyMessage, setCopyMessage] = useState(''); // State for copy confirmation

    // NOTE: Replace 'http://localhost:5000' with your deployed backend URL in a real application.
    const API_URL = 'http://localhost:5000/api/translate';

    // Filter languages for target (cannot be 'auto')
    const targetLanguages = languages.filter(lang => lang.code !== 'auto');
    
    // Core Translation Logic using native fetch API
    const handleTranslate = useCallback(async () => {
        if (!inputText.trim()) {
            setError("Please enter text to translate.");
            return;
        }

        if (sourceLang === targetLang) {
            setError("Source and Target languages cannot be the same.");
            return;
        }

        setLoading(true);
        setError('');
        setTranslatedText('');
        setCopyMessage('');

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    text: inputText,
                    sourceLang,
                    targetLang,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                // If backend returns 4xx or 5xx status, use the error message from the body
                throw new Error(data.error || "Translation failed due to server error.");
            }
            
            setTranslatedText(data.translatedText);

        } catch (err) {
            console.error("Frontend Error:", err);
            // Display a user-friendly error message
            setError(`Translation failed: ${err.message}. Ensure the backend server is running on ${API_URL}`);
        } finally {
            setLoading(false);
        }
    }, [inputText, sourceLang, targetLang]);


    // Feature 1: Copy Translated Text (Replacing alert() with state-based message)
    const handleCopy = () => {
        if (!translatedText) return;

        // Use document.execCommand('copy') for better compatibility in iFrames
        try {
            const tempInput = document.createElement('textarea');
            tempInput.value = translatedText;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);

            setCopyMessage('Copied to clipboard!');
            setTimeout(() => setCopyMessage(''), 3000); // Clear message after 3 seconds
        } catch (err) {
            console.error('Could not copy text: ', err);
            setError('Failed to copy text. Browser may restrict clipboard access.');
            setTimeout(() => setError(''), 3000);
        }
    };

    // Feature 2: Text-to-Speech (Replacing alert() with state-based error)
    const handleSpeak = (text) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            // Find the voice for the target language (optional: for better voice match)
            const voices = window.speechSynthesis.getVoices();
            const targetVoice = voices.find(voice => voice.lang.startsWith(targetLang));
            if (targetVoice) {
                utterance.voice = targetVoice;
            } else {
                utterance.lang = targetLang; // Fallback to language code
            }
            window.speechSynthesis.speak(utterance);
        } else {
            setError('Text-to-speech not supported in your browser.');
            console.error('Text-to-speech not supported in this browser.');
            setTimeout(() => setError(''), 5000);
        }
    };

    // Helper function to swap languages
    const handleSwap = () => {
        // Temporarily store current languages and text
        const currentSourceLang = sourceLang;
        const currentTargetLang = targetLang;
        const currentInputText = inputText;
        const currentTranslatedText = translatedText;

        // Perform the swap
        // If the source was 'auto', it becomes the new target's language code
        // The new source language is the previous target language
        setSourceLang(currentTargetLang);
        setTargetLang(currentSourceLang === 'auto' ? 'en' : currentSourceLang); // Default target back to 'en' if the source was 'auto'
        
        // Swap text content
        setInputText(currentTranslatedText);
        setTranslatedText(currentInputText); // The previous input text is now the new translated text (for display until re-translation)
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-8 font-sans">
            <div className="max-w-4xl mx-auto my-6 p-6 sm:p-8 bg-white shadow-2xl rounded-2xl">
                <h1 className="text-3xl sm:text-4xl text-center text-blue-700 font-extrabold pb-4 mb-6 border-b-4 border-blue-100 tracking-tight">
                    <span role="img" aria-label="globe">🌍</span> Real-time Language Translator
                </h1>
                
                {/* Language Selection and Swap */}
                <div className="flex flex-col sm:flex-row justify-between items-center mb-6 space-y-4 sm:space-y-0">
                    <div className="flex-1 mr-0 sm:mr-4 w-full">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Source Language:</label>
                        <select
                            className="w-full p-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:ring-blue-500 transition duration-150"
                            value={sourceLang}
                            onChange={(e) => setSourceLang(e.target.value)}
                        >
                            {languages.map(lang => (
                                <option key={lang.code} value={lang.code} disabled={lang.code !== 'auto' && lang.code === targetLang}>{lang.name}</option>
                            ))}
                        </select>
                    </div>

                    <button 
                        onClick={handleSwap}
                        disabled={loading || !inputText}
                        className="p-3 bg-gray-200 text-gray-700 rounded-full hover:bg-blue-200 transition duration-150 transform hover:rotate-12 disabled:opacity-50 mt-4 sm:mt-8"
                        title="Swap Languages"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                        </svg>
                    </button>
                    
                    <div className="flex-1 ml-0 sm:ml-4 w-full">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Target Language:</label>
                        <select
                            className="w-full p-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:ring-blue-500 transition duration-150"
                            value={targetLang}
                            onChange={(e) => setTargetLang(e.target.value)}
                        >
                            {targetLanguages.map(lang => (
                                <option key={lang.code} value={lang.code} disabled={lang.code === sourceLang}>{lang.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Input Text Area */}
                <div className="mb-6">
                    <textarea
                        className="w-full h-36 p-4 rounded-xl border-2 border-gray-300 resize-none text-lg placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 transition duration-150"
                        placeholder="Enter text to translate..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                    />
                </div>

                {/* Translate Button */}
                <div className="text-center mb-6">
                    <button
                        className="px-8 py-3 rounded-full bg-blue-600 text-white font-bold text-lg shadow-md hover:bg-blue-700 transition duration-150 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={handleTranslate}
                        disabled={loading}
                    >
                        {loading ? (
                            <div className="flex items-center justify-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Translating...
                            </div>
                        ) : 'Translate'}
                    </button>
                </div>

                {/* Error and Success Message Display */}
                {(error || copyMessage) && (
                    <div className={`text-center p-3 mb-4 rounded-lg font-medium transition duration-300 
                        ${error ? 'bg-red-100 text-red-700 border border-red-400' : 'bg-green-100 text-green-700 border border-green-400'}`}>
                        {error || copyMessage}
                    </div>
                )}

                {/* Translated Result */}
                <div className="mt-8 p-6 border-4 border-green-200 bg-green-50 rounded-xl min-h-[120px] relative shadow-inner">
                    <h3 className="text-xl font-semibold text-green-700 mb-3 border-b border-green-300 pb-2">Translated Result:</h3>
                    <p className="text-xl text-gray-800 break-words pr-16">
                        {translatedText || (loading ? 'Please wait...' : 'Your translation will appear here.')}
                    </p>

                    {/* Optional Features (Copy and Text-to-Speech) */}
                    {translatedText && (
                        <div className="absolute top-4 right-4 flex space-x-2">
                            <button
                                className="p-2 rounded-full bg-white text-gray-600 shadow hover:bg-gray-100 transition"
                                onClick={handleCopy}
                                title="Copy Translated Text"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" />
                                    <path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h8a2 2 0 00-2-2H5z" />
                                </svg>
                            </button>
                            <button
                                className="p-2 rounded-full bg-white text-gray-600 shadow hover:bg-gray-100 transition"
                                onClick={() => handleSpeak(translatedText)}
                                title="Text-to-Speech"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 5.757a1 1 0 00-1.414 1.414L14.586 10l-1.343 1.343a1 1 0 101.414 1.414L16 10.707l1.343 1.343a1 1 0 001.414-1.414L17.414 10l1.343-1.343a1 1 0 00-1.414-1.414L16 9.293l-1.343-1.343z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TranslatorApp;
