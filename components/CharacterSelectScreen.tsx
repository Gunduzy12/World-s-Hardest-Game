
import React from 'react';
import type { Character } from '../types';
import { PLAYER_SIZE } from '../constants';

interface CharacterSelectScreenProps {
  characters: Character[];
  totalCoins: number;
  ownedCharacters: Set<number>;
  selectedCharacterId: number;
  onBuy: (character: Character) => void;
  onSelect: (characterId: number) => void;
  onClose: () => void;
}

const CharacterSelectScreen: React.FC<CharacterSelectScreenProps> = ({
  characters,
  totalCoins,
  ownedCharacters,
  selectedCharacterId,
  onBuy,
  onSelect,
  onClose,
}) => {
  return (
    <div className="absolute inset-0 bg-gray-900 bg-opacity-90 flex flex-col items-center justify-center text-center p-8">
      <div className="w-full max-w-3xl">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-4xl font-bold text-yellow-400">Characters</h2>
            <button onClick={onClose} className="text-2xl font-bold text-gray-400 hover:text-white">&times;</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {characters.map((char) => {
            const isOwned = ownedCharacters.has(char.id);
            const isSelected = selectedCharacterId === char.id;
            const canAfford = totalCoins >= char.cost;

            return (
              <div key={char.id} className="bg-gray-800 p-4 rounded-lg flex flex-col items-center justify-between shadow-lg border-2 border-transparent hover:border-yellow-400 transition-colors">
                <div className="mb-3">
                    <div style={{ width: PLAYER_SIZE * 2, height: PLAYER_SIZE * 2, backgroundColor: char.color }} className="rounded-md"></div>
                </div>
                <h3 className="text-lg font-bold mb-2">{char.name}</h3>
                
                {isSelected ? (
                   <button disabled className="w-full px-4 py-2 text-sm font-bold bg-gray-600 text-white rounded-md cursor-not-allowed">Selected</button>
                ) : isOwned ? (
                    <button onClick={() => onSelect(char.id)} className="w-full px-4 py-2 text-sm font-bold bg-green-500 hover:bg-green-600 text-white rounded-md transition-colors">Select</button>
                ) : (
                    <button 
                        onClick={() => onBuy(char)} 
                        disabled={!canAfford}
                        className={`w-full px-4 py-2 text-sm font-bold text-white rounded-md transition-colors ${canAfford ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-600 cursor-not-allowed'}`}
                    >
                        Buy ({char.cost})
                    </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CharacterSelectScreen;
