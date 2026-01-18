import React, { useState, useCallback } from 'react';
import Game from './components/Game';
import CharacterSelectScreen from './components/CharacterSelectScreen';
import { LEVELS, CHARACTERS, COLORS } from './constants';
import type { Character } from './types';

function App() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [deaths, setDeaths] = useState(0);
  const [gameState, setGameState] = useState<'mainMenu' | 'playing' | 'shop' | 'levelComplete' | 'gameComplete'>('mainMenu');
  const [totalCoins, setTotalCoins] = useState(0);
  const [ownedCharacters, setOwnedCharacters] = useState<Set<number>>(new Set([0]));
  const [selectedCharacterId, setSelectedCharacterId] = useState(0);

  const currentLevel = LEVELS[levelIndex];
  const selectedCharacter = CHARACTERS.find(c => c.id === selectedCharacterId) || CHARACTERS[0];

  const handlePlayerDeath = useCallback(() => {
    setDeaths(prev => prev + 1);
  }, []);

  const handleLevelComplete = useCallback((coinsCollected: number) => {
    setTotalCoins(prev => prev + coinsCollected * 10);
    if (levelIndex < LEVELS.length - 1) {
      setGameState('levelComplete');
    } else {
      setGameState('gameComplete');
    }
  }, [levelIndex]);

  const goToNextLevel = () => {
    if (levelIndex < LEVELS.length - 1) {
      setLevelIndex(prev => prev + 1);
      setGameState('mainMenu');
    }
  };

  const restartGame = () => {
    setLevelIndex(0);
    setDeaths(0);
    setTotalCoins(0);
    setOwnedCharacters(new Set([0]));
    setSelectedCharacterId(0);
    setGameState('mainMenu');
  }

  const handleBuyCharacter = (character: Character) => {
    if (totalCoins >= character.cost) {
      setTotalCoins(prev => prev - character.cost);
      setOwnedCharacters(prev => new Set(prev).add(character.id));
    }
  };

  const handleSelectCharacter = (characterId: number) => {
    if (ownedCharacters.has(characterId)) {
      setSelectedCharacterId(characterId);
    }
  };

  const renderGameContent = () => {
    switch (gameState) {
      case 'playing':
        return (
          <Game
            key={levelIndex} 
            level={currentLevel}
            onDeath={handlePlayerDeath}
            onComplete={handleLevelComplete}
            characterColor={selectedCharacter.color}
          />
        );
      case 'shop':
        return (
            <CharacterSelectScreen
                characters={CHARACTERS}
                totalCoins={totalCoins}
                ownedCharacters={ownedCharacters}
                selectedCharacterId={selectedCharacterId}
                onBuy={handleBuyCharacter}
                onSelect={handleSelectCharacter}
                onClose={() => setGameState('mainMenu')}
            />
        );
      case 'levelComplete':
        return (
          <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center text-center">
            <h2 className="text-5xl font-bold text-green-400 mb-4">Level Complete!</h2>
            <button
              onClick={goToNextLevel}
              className="px-8 py-4 bg-green-500 text-white font-bold text-2xl rounded-lg hover:bg-green-600 transition-colors duration-300 shadow-xl"
            >
              Next Level
            </button>
          </div>
        );
      case 'gameComplete':
        return (
           <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center text-center">
            <h2 className="text-6xl font-bold text-yellow-400 mb-4">You Win!</h2>
            <p className="text-2xl mb-6">You beat the World's Hardest Game with only {deaths} deaths!</p>
            <button
              onClick={restartGame}
              className="px-8 py-4 bg-blue-500 text-white font-bold text-2xl rounded-lg hover:bg-blue-600 transition-colors duration-300 shadow-xl"
            >
              Play Again
            </button>
          </div>
        );
      case 'mainMenu':
      default:
        return (
             <div className="absolute inset-0 bg-gray-900 bg-opacity-50 flex flex-col items-center justify-center text-center">
                <h2 className="text-5xl font-bold mb-8">Level {levelIndex + 1}</h2>
                <button
                onClick={() => setGameState('playing')}
                className="px-8 py-4 bg-red-500 text-white font-bold text-2xl rounded-lg hover:bg-red-600 transition-colors duration-300 shadow-xl"
              >
                Start
              </button>
            </div>
        )
    }
  }


  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 font-mono">
      <div className="w-full max-w-4xl">
        <header className="flex justify-between items-center mb-4 p-4 bg-gray-800 rounded-lg shadow-lg">
          <h1 className="text-2xl font-bold text-red-500">World's Hardest Game</h1>
          <div className="flex items-center space-x-6 text-lg">
            <p>Level: <span className="font-bold text-yellow-400">{levelIndex + 1} / {LEVELS.length}</span></p>
            <p>Deaths: <span className="font-bold text-yellow-400">{deaths}</span></p>
            <p>Coins: <span className="font-bold text-yellow-400">{totalCoins}</span></p>
            <button onClick={() => setGameState('shop')} className="px-4 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition-colors">Characters</button>
          </div>
        </header>

        <main className="relative bg-gray-800 rounded-lg shadow-inner flex items-center justify-center p-2" style={{ height: '616px' }}>
          {renderGameContent()}
        </main>
      </div>
    </div>
  );
}

export default App;