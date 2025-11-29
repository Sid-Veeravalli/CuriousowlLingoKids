import React from 'react';
import { SceneConfig } from '../types';

interface SceneSelectorProps {
  scenes: SceneConfig[];
  currentSceneId: string;
  onSelectScene: (id: string) => void;
  completedScenes: string[];
}

const SceneSelector: React.FC<SceneSelectorProps> = ({ 
  scenes, 
  currentSceneId, 
  onSelectScene,
  completedScenes
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6 p-4 bg-white rounded-2xl shadow-sm border-2 border-brand-blue/20">
      <h2 className="text-xl font-bold text-gray-700 mr-4">Choose a Scene:</h2>
      <div className="flex flex-wrap gap-3 justify-center">
        {scenes.map((scene) => {
          const isSelected = scene.id === currentSceneId;
          const isCompleted = completedScenes.includes(scene.id);
          
          return (
            <button
              key={scene.id}
              onClick={() => onSelectScene(scene.id)}
              className={`
                px-4 py-2 rounded-full font-bold transition-all transform hover:scale-105
                border-2 flex items-center gap-2
                ${isSelected 
                  ? 'bg-brand-blue text-white border-brand-blue shadow-lg scale-105' 
                  : 'bg-white text-gray-600 border-gray-200 hover:border-brand-blue hover:text-brand-blue'
                }
              `}
            >
              <span>{isCompleted ? '✅' : '⚪'}</span>
              {scene.title}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SceneSelector;