import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, X, Users, Play } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { ArrowRight, Home, RotateCcw } from 'lucide-react';

export default function PlayerSetup({ onStartGame, minPlayers = 2, maxPlayers = 12, gameTitle, onEndGame }) {
  const { t } = useLanguage();
  const [players, setPlayers] = useState([]);
  const [newPlayerName, setNewPlayerName] = useState('');

  const addPlayer = () => {
    if (newPlayerName.trim() && !players.includes(newPlayerName.trim()) && players.length < maxPlayers) {
      setPlayers([...players, newPlayerName.trim()]);
      setNewPlayerName('');
    }
  };

  const removePlayer = (playerToRemove) => {
    setPlayers(players.filter(player => player !== playerToRemove));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addPlayer();
    }
  };

  const canStart = players.length >= minPlayers;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-md mx-auto pt-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">{gameTitle}</h1>
          <p className="text-white/70">{t('addPlayers')}</p>
        </motion.div>

        <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-800">
              <Users className="w-5 h-5" />
              {t('addPlayers')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder={t('playerName')}
                value={newPlayerName}
                onChange={(e) => setNewPlayerName(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 bg-white text-gray-900 placeholder:text-gray-500 border-gray-300"
                maxLength={15}
              />
              <Button
                onClick={addPlayer}
                disabled={!newPlayerName.trim() || players.includes(newPlayerName.trim()) || players.length >= maxPlayers}
                size="icon"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            <div className="min-h-[120px]">
              <AnimatePresence>
                {players.map((player, index) => (
                  <motion.div
                    key={player}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex items-center justify-between py-2"
                  >
                    <Badge 
                      variant="secondary" 
                      className="text-sm px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-gray-800"
                    >
                      {player}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removePlayer(player)}
                      className="text-red-500 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {players.length < minPlayers && (
              <p className="text-sm text-gray-500 text-center">
                {t('minPlayers', { min: minPlayers })}
              </p>
            )}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Button
            onClick={() => onStartGame(players)}
            disabled={!canStart}
            className="w-full py-6 text-lg font-semibold bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:opacity-50"
          >
            <Play className="w-5 h-5 mr-2" />
            {t('startGame')} ({players.length} {t('player', { count: players.length }).toLowerCase()})
          </Button>

          <Button
            onClick={onEndGame}
            variant="outline"
            className="w-full py-6 text-lg font-semibold bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <Home className="w-5 h-5 mr-2" />
            {t('backToMenu')}
          </Button>
        </div>
      </div>
    </div>
  );
}