import React from 'react';
import { SceneItem, LanguageCode } from '../types';

interface ItemPanelProps {
  items: SceneItem[];
  placedItemIds: string[];
  onItemClick: (item: SceneItem) => void;
  language: LanguageCode;   // NEW
}

const ItemPanel: React.FC<ItemPanelProps> = ({ items, placedItemIds, onItemClick, language }) => {
  return (
    <div className="bg-white p-4 rounded-3xl shadow-sm border-2 border-brand-orange/20 h-full">
      <h3 className="text-xl font-bold text-gray-700 mb-4 text-center">Vocabulary</h3>

      <div className="grid grid-cols-2 sm:grid-cols-1 gap-3">
        {items.map((item) => {
          const isPlaced = placedItemIds.includes(item.id);

          // NEW: pick label based on language
          const displayLabel = item.translations?.[language] ?? item.wordForeign;

          return (
            <button
              key={item.id}
              onClick={() => onItemClick(item)}
              disabled={isPlaced}
              className={`
                p-4 rounded-2xl text-left transition-all duration-300 relative overflow-hidden group
                ${isPlaced 
                  ? 'bg-green-100 text-green-700 cursor-default border-2 border-green-200' 
                  : 'bg-gray-50 hover:bg-brand-blue hover:text-white border-2 border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1'
                }
              `}
            >
              <div className="flex justify-between items-center z-10 relative">
                {/* NEW: use translated label */}
                <span className="text-lg font-bold">{displayLabel}</span>

                {isPlaced && (
                  <span className="text-green-600 bg-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                    ✓
                  </span>
                )}
              </div>

              <div className="text-xs opacity-70 mt-1 font-medium z-10 relative">
                {isPlaced ? item.wordEnglish : 'Click to place'}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 text-center text-sm text-gray-400 font-medium">
        {placedItemIds.length} / {items.length} placed
      </div>
    </div>
  );
};

export default ItemPanel;
