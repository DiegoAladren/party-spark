"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Globe, GamepadIcon, Users, Lightbulb, Target } from 'lucide-react';
import { LanguageProvider, useLanguage } from '../components/LanguageContext.jsx';
import GameCard from '../components/GameCards.jsx';
import PlayerSetup from '../components/PlayerSetup.jsx';
import NeverHaveIEver from '../components/games/NeverHaveIEver.jsx';
import WhosMostLikely from '../Components/games/WhosMostLikely.jsx';
import TwoTruthsAndALie from '../components/games/TwoTruthsAndALie.jsx';
import GetToKnow from '../Components/games/GetToKnow.jsx';

function PartyGamesContent() {
  const { t, language, setLanguage } = useLanguage();
  const [currentView, setCurrentView] = useState('menu'); // 'menu', 'setup', 'game'
  const [selectedGame, setSelectedGame] = useState(null);
  const [players, setPlayers] = useState([]);

  const games = [
    {
      id: 'never_have_i_ever',
      title: t('neverHaveIEver'),
      description: 'Descubre secretos',
      icon: GamepadIcon,
      gradient: 'bg-gradient-to-br from-pink-500 to-purple-600',
      component: NeverHaveIEver,
      minPlayers: 2
    },
    {
      id: 'whos_most_likely', 
      title: t('whosMostLikely'),
      description: 'Vota por tus amigos',
      icon: Users,
      gradient: 'bg-gradient-to-br from-orange-500 to-red-600',
      component: WhosMostLikely,
      minPlayers: 3
    },
    {
      id: 'two_truths_lie',
      title: t('twoTruthsLie'),
      description: 'Adivina la mentira',
      icon: Target,
      gradient: 'bg-gradient-to-br from-green-500 to-teal-600',
      component: TwoTruthsAndALie,
      minPlayers: 3
    },
    {
      id: 'get_to_know',
      title: t('getToKnow'),
      description: 'Aprende sobre tus amigos',
      icon: Lightbulb,
      gradient: 'bg-gradient-to-br from-indigo-500 to-purple-600',
      component: GetToKnow,
      minPlayers: 2
    }
  ];

  const handleGameSelect = (game) => {
    setSelectedGame(game);
    setCurrentView('setup');
  };

  const handleStartGame = (playerList) => {
    setPlayers(playerList);
    setCurrentView('game');
  };

  const handleEndGame = () => {
    setCurrentView('menu');
    setSelectedGame(null);
    setPlayers([]);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'es' : 'en');
  };

  if (currentView === 'game' && selectedGame) {
    const GameComponent = selectedGame.component;
    return <GameComponent players={players} onEndGame={handleEndGame} />;
  }

  if (currentView === 'setup' && selectedGame) {
    return (
      <PlayerSetup
        onStartGame={handleStartGame}
        minPlayers={selectedGame.minPlayers}
        gameTitle={selectedGame.title}
        onEndGame={handleEndGame}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-md mx-auto pt-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex justify-center items-center gap-4 mb-4">

            <h1
              className="text-4xl font-extrabold text-transparent bg-clip-text 
                        bg-gradient-to-r from-white via-white to-white
                        drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] 
                        leading-tight pb-2"
            >
              {t('partyGames')}
            </h1>

            <Button
              onClick={toggleLanguage}
              variant="outline"
              size="icon"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <Globe className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-white/70 text-lg">{t('selectGame')}</p>
        </motion.div>

        <div className="space-y-4">
          {games.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <GameCard
                title={game.title}
                description={game.description}
                icon={game.icon}
                gradient={game.gradient}
                onClick={() => handleGameSelect(game)}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <p className="text-white/50 text-sm">
            Pasa el teléfono entre turnos • {language === 'en' ? 'English' : 'Español'}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default function PartyGames() {
  return (
    <LanguageProvider>
      <PartyGamesContent />
    </LanguageProvider>
  );
}

