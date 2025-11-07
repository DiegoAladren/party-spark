"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Home, Users } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function TwoTruthsAndALie({ players, onEndGame }) {
  const { t } = useLanguage();
  const [currentPlayer, setCurrentPlayer] = useState(0);

  const nextTurn = () => {
    setCurrentPlayer((currentPlayer + 1) % players.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-blue-900 p-4">
      <div className="max-w-md mx-auto pt-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">{t('twoTruthsTitle')}</h1>
          <p className="text-white/70">{t('turn').toLowerCase()} de {players[currentPlayer]}</p>
        </motion.div>

        <motion.div
          key={currentPlayer}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
            <CardContent className="p-8 text-center">
              <div className="text-6xl mb-4">🎭</div>
              <p className="text-2xl font-bold text-gray-800 leading-relaxed mb-4">
                {t('truthsPrompt', { player: players[currentPlayer] })}
              </p>
              <div className="space-y-3 text-left">
                <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-400">
                  <p className="text-sm font-semibold text-green-700">Verdad</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-400">
                  <p className="text-sm font-semibold text-green-700">Verdad</p>
                </div>
                <div className="p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
                  <p className="text-sm font-semibold text-red-700">Mentira</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Los otros jugadores deben adivinar cuál es la mentira
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <div className="space-y-4">
          <Button
            onClick={nextTurn}
            className="w-full py-6 text-lg font-semibold bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
          >
            <ArrowRight className="w-5 h-5 mr-2" />
            {t('nextTurn')}
          </Button>

          <Button
            onClick={onEndGame}
            variant="outline"
            className="w-full py-4 bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <Home className="w-4 h-4 mr-2" />
            {t('endGame')}
          </Button>
        </div>
      </div>
    </div>
  );
}