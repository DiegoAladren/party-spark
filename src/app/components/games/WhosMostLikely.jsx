"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Home, RotateCcw, Vote } from 'lucide-react';
import { useLanguage } from '@/app/components/LanguageContext';

const likelyStatements = {
  en: [
    "become famous",
    "forget their own birthday", 
    "survive a zombie apocalypse",
    "become a millionaire",
    "get lost in their own neighborhood",
    "eat pizza for every meal",
    "become president",
    "adopt 20 cats",
    "win a reality TV show",
    "accidentally dye their hair green",
    "become a professional dancer",
    "get trapped in an elevator",
    "win a hot dog eating contest",
    "become a superhero",
    "get married in Vegas",
    "become a social media influencer",
    "accidentally send a text to the wrong person",
    "become a professional athlete",
    "get a tattoo they regret",
    "become a teacher"
  ],
  es: [
  ]
};

export default function WhosMostLikely({ players, onEndGame }) {
  const { t, language } = useLanguage();
  const [currentStatement, setCurrentStatement] = useState('');
  const [usedStatements, setUsedStatements] = useState([]);
  const [votes, setVotes] = useState({});
  const [votesRemaining, setVotesRemaining] = useState(players.length);
  const [showResults, setShowResults] = useState(false);

  const getRandomStatement = () => {
    const statements = likelyStatements[language];
    const availableStatements = statements.filter(s => !usedStatements.includes(s));
    
    if (availableStatements.length === 0) {
      setUsedStatements([]);
      return statements[Math.floor(Math.random() * statements.length)];
    }
    
    const statement = availableStatements[Math.floor(Math.random() * availableStatements.length)];
    setUsedStatements([...usedStatements, statement]);
    return statement;
  };

  React.useEffect(() => {
    const statements = likelyStatements[language];
    const availableStatements = statements.filter(s => !usedStatements.includes(s));
    
    if (availableStatements.length === 0) {
      setUsedStatements([]);
      setCurrentStatement(statements[Math.floor(Math.random() * statements.length)]);
    } else {
      const statement = availableStatements[Math.floor(Math.random() * availableStatements.length)];
      setUsedStatements(prev => [...prev, statement]);
      setCurrentStatement(statement);
    }
  }, [language]);

  const voteForPlayer = (player) => {
    if (votesRemaining > 0) {
      setVotes(prev => ({
        ...prev,
        [player]: (prev[player] || 0) + 1
      }));
      setVotesRemaining(prev => prev - 1);
    }
  };

  const nextRound = () => {
    setVotes({});
    setVotesRemaining(players.length);
    setShowResults(false);
    setCurrentStatement(getRandomStatement());
  };

  const showVoteResults = () => {
    setShowResults(true);
  };

  const getWinner = () => {
    const maxVotes = Math.max(...Object.values(votes), 0);
    return Object.keys(votes).filter(player => votes[player] === maxVotes);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-red-900 to-pink-900 p-4">
      <div className="max-w-md mx-auto pt-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">{t('whosMostLikelyTitle')}</h1>
          <p className="text-white/70">{t('votesLeft', { votes: votesRemaining })}</p>
        </motion.div>

        {!showResults ? (
          <>
            <motion.div
              key={currentStatement}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-8"
            >
              <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
                <CardContent className="p-8 text-center">
                  <div className="text-6xl mb-4">🤔</div>
                  <p className="text-gray-600 text-lg mb-4">{t('mostLikelyPrompt')}</p>
                  <p className="text-2xl font-bold text-gray-800 leading-relaxed">
                    {currentStatement}
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <div className="space-y-3 mb-6">
              <AnimatePresence>
                {players.map((player, index) => (
                  <motion.div
                    key={player}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      onClick={() => voteForPlayer(player)}
                      disabled={votesRemaining === 0}
                      className="w-full p-4 text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 disabled:opacity-50"
                    >
                      <Vote className="w-5 h-5 mr-2" />
                      {player}
                      {votes[player] > 0 && (
                        <Badge className="ml-2 bg-white text-purple-600">
                          {votes[player]}
                        </Badge>
                      )}
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={showVoteResults}
                disabled={votesRemaining === players.length}
                className="flex-1 py-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
              >
                Ver Resultados
              </Button>
              
              <Button
                onClick={onEndGame}
                variant="outline"
                className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <Home className="w-4 h-4 mr-2" />
                {t('endGame')}
              </Button>
            </div>
          </>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-8"
            >
              <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
                <CardContent className="p-8 text-center">
                  <div className="text-6xl mb-4">🏆</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Resultados</h3>
                  <div className="space-y-2">
                    {Object.entries(votes)
                      .sort(([,a], [,b]) => b - a)
                      .map(([player, count]) => (
                        <div key={player} className="flex justify-between items-center text-gray-700">
                          <span className="font-semibold text-gray-900">{player}</span>
                          <Badge variant="secondary text-gray-900">{count} votos</Badge>
                        </div>
                      ))
                    }
                  </div>
                  <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
                    <p className="font-bold text-yellow-800">
                      ¡{getWinner().join(', ')} tiene más votos!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <div className="flex gap-3">
              <Button
                onClick={nextRound}
                className="flex-1 py-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
              >
                <ArrowRight className="w-5 h-5 mr-2" />
                Siguiente Ronda
              </Button>
              
              <Button
                onClick={onEndGame}
                variant="outline"
                className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <Home className="w-4 h-4 mr-2" />
                {t('endGame')}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
