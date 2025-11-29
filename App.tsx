import React, { useState } from 'react';
import { SCENES } from './constants';
import SceneSelector from './components/SceneSelector';
import SceneView from './components/SceneView';
import type { LanguageCode } from './types';

function App() {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [completedSceneIds, setCompletedSceneIds] = useState<string[]>([]);
  const [language, setLanguage] = useState<LanguageCode>('es');

  const currentScene = SCENES[currentSceneIndex];

  const handleSceneSelect = (id: string) => {
    const index = SCENES.findIndex(s => s.id === id);
    if (index !== -1) {
      setCurrentSceneIndex(index);
    }
  };

  const handleSceneComplete = () => {
    if (!completedSceneIds.includes(currentScene.id)) {
      setCompletedSceneIds(prev => [...prev, currentScene.id]);
    }
  };

  const handleNextScene = () => {
    if (currentSceneIndex < SCENES.length - 1) {
      setCurrentSceneIndex(prev => prev + 1);
    } else {
      setCurrentSceneIndex(0);
    }
  };

  // Language locking logic:
  // - You can change language freely before any scene is completed
  // - You cannot change while some scenes are done but not all
  // - You can change again after all scenes are completed (and it resets progress)
  const canChangeLanguage =
    completedSceneIds.length === 0 || completedSceneIds.length === SCENES.length;

  const handleLanguageChange = (lang: LanguageCode) => {
    if (lang === language) return;
    if (!canChangeLanguage) return;

    setLanguage(lang);
    setCurrentSceneIndex(0);
    setCompletedSceneIds([]);
  };

  return (
    <div className="min-h-screen bg-brand-blue/10 font-sans pb-10">
      {/* Header */}
      <header className="bg-brand-yellow py-4 shadow-md mb-8 border-b-4 border-brand-orange">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800 tracking-wider">
           Lingo<span className="text-brand-blue">Kids</span>
           <span className="text-sm text-gray-500 ml-2 font-normal">from CuriousOwl</span>
          </h1>
          <div className="text-sm font-bold bg-white/50 px-3 py-1 rounded-full text-gray-700">
            Progress: {completedSceneIds.length} / {SCENES.length}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4" data-language={language}>
        {/* Scene selector + language selector row */}
        <div className="flex flex-col gap-4 mb-6 lg:flex-row lg:items-center lg:justify-between">
          <SceneSelector
            scenes={SCENES}
            currentSceneId={currentScene.id}
            onSelectScene={handleSceneSelect}
            completedScenes={completedSceneIds}
          />

          <div className="flex items-center gap-3 justify-center lg:justify-end">
            <span className="font-semibold text-gray-700">Choose a Language:</span>

            <button
              onClick={() => handleLanguageChange('es')}
              disabled={!canChangeLanguage && language !== 'es'}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                language === 'es'
                  ? 'bg-brand-blue text-white'
                  : 'bg-gray-200 text-gray-700'
              } ${!canChangeLanguage && language !== 'es' ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              Spanish
            </button>

            <button
              onClick={() => handleLanguageChange('it')}
              disabled={!canChangeLanguage && language !== 'it'}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                language === 'it'
                  ? 'bg-brand-blue text-white'
                  : 'bg-gray-200 text-gray-700'
              } ${!canChangeLanguage && language !== 'it' ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              Italian
            </button>

            <button
              onClick={() => handleLanguageChange('de')}
              disabled={!canChangeLanguage && language !== 'de'}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                language === 'de'
                  ? 'bg-brand-blue text-white'
                  : 'bg-gray-200 text-gray-700'
              } ${!canChangeLanguage && language !== 'de' ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              German
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2rem] shadow-xl border-4 border-white">
          <div className="mb-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800">{currentScene.title}</h2>
            <p className="text-gray-500 mt-1">Click the words to build the scene!</p>
          </div>

          <SceneView
            scene={currentScene}
            onSceneComplete={handleSceneComplete}
            onNextScene={handleNextScene}
            language={language}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-400 text-sm">
        <p>LingoKids - Learning made fun for everyone!</p>
      </footer>
    </div>
  );
}

export default App;
