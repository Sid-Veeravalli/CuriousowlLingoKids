import React, { useState, useEffect, useCallback, useRef } from 'react';
import { SceneConfig, SceneItem, GameStatus, LanguageCode } from '../types';
import IllustrationArea from './IllustrationArea';
import ItemPanel from './ItemPanel';
import MicroQuestionModal from './MicroQuestionModal';

interface SceneViewProps {
  scene: SceneConfig;
  onSceneComplete: () => void;
  onNextScene: () => void;
  language: LanguageCode;
}

const SceneView: React.FC<SceneViewProps> = ({ scene, onSceneComplete, onNextScene, language }) => {
  const [placedItemIds, setPlacedItemIds] = useState<string[]>([]);
  const [gameStatus, setGameStatus] = useState<GameStatus>(GameStatus.PLAYING);
  const [feedback, setFeedback] = useState<{ message: string; type: 'error' | 'success' } | null>(null);

  // Avoid stacked timers
  const toastTimer = useRef<NodeJS.Timeout | null>(null);

  // Reset state when scene changes
  useEffect(() => {
    setPlacedItemIds([]);
    setGameStatus(GameStatus.PLAYING);
    setFeedback(null);
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
      toastTimer.current = null;
    }
  }, [scene.id]);

  // Move to quiz when all items placed
  useEffect(() => {
    if (placedItemIds.length === scene.items.length && gameStatus === GameStatus.PLAYING) {
      const timer = setTimeout(() => {
        setGameStatus(GameStatus.QUIZ);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [placedItemIds, scene.items.length, gameStatus]);

  // Localised praise
  const praiseByLanguage: Record<LanguageCode, string> = {
    es: "¡Muy bien!",
    it: "Ottimo!",
    de: "Sehr gut!",
  };

  const handleItemClick = useCallback((item: SceneItem) => {
    if (placedItemIds.includes(item.id)) return;

    // Rule check
    if (scene.rules) {
      const violatedRule = scene.rules.find(
        rule =>
          rule.type === 'orderConstraint' &&
          rule.afterItemId === item.id &&
          !placedItemIds.includes(rule.beforeItemId)
      );

      if (violatedRule) {
        // Prevent double timers
        if (toastTimer.current) clearTimeout(toastTimer.current);

        setFeedback({ message: violatedRule.message, type: 'error' });

        toastTimer.current = setTimeout(() => {
          setFeedback(null);
          toastTimer.current = null;
        }, 3000);

        return;
      }
    }

    // Place item
    setPlacedItemIds(prev => [...prev, item.id]);

    // Positive toast
    if (toastTimer.current) clearTimeout(toastTimer.current);

    const praise = praiseByLanguage[language] ?? "Great!";

    setFeedback({
      message: `${praise} That is ${item.wordEnglish}!`,
      type: 'success'
    });

    toastTimer.current = setTimeout(() => {
      setFeedback(null);
      toastTimer.current = null;
    }, 2500);

  }, [placedItemIds, scene.rules, language]);

  const handleQuizCompletion = (success: boolean) => {
    if (success) {
      setGameStatus(GameStatus.COMPLETED);
      onSceneComplete();
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      
      {/* Feedback Toast */}
      {feedback && (
        <div
          className={`
            fixed top-24 left-1/2 transform -translate-x-1/2 z-50
            px-6 py-3 rounded-full shadow-xl font-bold text-center
            bg-opacity-95 transition-all duration-300
            ${feedback.type === 'error'
              ? 'bg-red-500 text-white'
              : 'bg-green-500 text-white'}
          `}
        >
          {feedback.message}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <IllustrationArea
            backgroundImage={scene.backgroundImage}
            items={scene.items}
            placedItemIds={placedItemIds}
            baseDescription={scene.baseDescription}
            character={scene.character}
          />
        </div>

        <div className="lg:col-span-1 h-full min-h-[300px]">
          <ItemPanel 
            items={scene.items}
            placedItemIds={placedItemIds}
            onItemClick={handleItemClick}
            language={language}
          />
        </div>
      </div>

      {gameStatus === GameStatus.QUIZ && (
        <MicroQuestionModal
          questionData={scene.microQuestion}
          onComplete={handleQuizCompletion}
          onNextScene={onNextScene}
          language={language}
        />
      )}
    </div>
  );
};

export default SceneView;
