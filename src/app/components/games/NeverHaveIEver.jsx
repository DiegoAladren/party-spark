"use client";

import React, { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Home, RotateCcw } from 'lucide-react';
import { useLanguage } from '../LanguageContext';


const neverStatements = {
  en: [
    "broken a bone",
    "been on TV",
    "eaten sushi", 
    "been to a concert",
    "owned a pet",
    "been skydiving",
    "cried during a movie",
    "been in love",
    "cheated on a test",
    "forgotten someone's name right after meeting them",
    "pretended to like a gift I didn't like",
    "stalked someone on social media",
    "lied about my age",
    "eaten food that fell on the floor",
    "had a crush on a teacher",
    "been skinny dipping",
    "gotten a tattoo",
    "been arrested",
    "pulled an all-nighter",
    "been to a wedding"
  ],
  es: [
  
  ]
};

export default function NeverHaveIEver({ players, onEndGame }) {
  const { t, language } = useLanguage();
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [usedStatements, setUsedStatements] = useState([]);
  const [currentStatement, setCurrentStatement] = useState('');

  // Helper function to select the next statement and update the list of used statements.
  // It takes the current `usedStatements` as an argument to avoid stale closures in `useCallback`
  // and returns the selected statement along with the updated list of used statements.
  const selectNextStatement = useCallback((currentUsedStatements) => {
    const allStatements = neverStatements[language];
    let availableStatements = allStatements.filter(s => !currentUsedStatements.includes(s));

    if (availableStatements.length === 0) {
      // If all statements have been used, reset the list and pick a new one from all.
      const statement = allStatements[Math.floor(Math.random() * allStatements.length)];
      return {
        statement: statement,
        newUsedStatements: [statement], // Start a new cycle with the current statement as used.
      };
    } else {
      // Otherwise, pick a statement from the available ones.
      const statement = availableStatements[Math.floor(Math.random() * availableStatements.length)];
      return {
        statement: statement,
        newUsedStatements: [...currentUsedStatements, statement], // Add the new statement to the used list.
      };
    }
  }, [language]); // `language` is a dependency. If it changes, this function is re-created.

  // Effect to initialize the current statement when the component mounts or `language` changes.
  useEffect(() => {
    // When the language changes, we want to start fresh with used statements.
    // Call `selectNextStatement` with an empty array to get the first statement for the new language.
    const { statement: initialStatement, newUsedStatements: initialUsed } = selectNextStatement([]);
    setCurrentStatement(initialStatement);
    setUsedStatements(initialUsed);
  }, [language, selectNextStatement]); // `selectNextStatement` is a dependency because its identity changes when `language` changes.

  const nextTurn = () => {
    setCurrentPlayer(prevPlayer => (prevPlayer + 1) % players.length);

    // Update `usedStatements` using its functional update form to ensure we have the latest state.
    setUsedStatements(prevUsedStatements => {
      const { statement: nextStatement, newUsedStatements: updatedUsedStatements } = selectNextStatement(prevUsedStatements);
      setCurrentStatement(nextStatement);
      return updatedUsedStatements;
    });
  };

  const handleNewStatement = () => {
    // Get a new random statement without changing the current player.
    setUsedStatements(prevUsedStatements => {
      const { statement: nextStatement, newUsedStatements: updatedUsedStatements } = selectNextStatement(prevUsedStatements);
      setCurrentStatement(nextStatement);
      return updatedUsedStatements;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-900 via-purple-900 to-indigo-900 p-4">
      <div className="max-w-md mx-auto pt-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">{t('neverHaveIEverTitle')}</h1>
          <p className="text-white/70">{t('turn').toLowerCase()} de {players[currentPlayer]}</p>
        </motion.div>

        <motion.div
          key={currentStatement} // Key ensures re-animation when statement changes
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
            <CardContent className="p-8 text-center">
              <div className="text-6xl mb-4">🔥</div>
              <p className="text-gray-600 text-lg mb-4">{t('neverPrompt')}</p>
              <p className="text-2xl font-bold text-gray-800 leading-relaxed">
                {currentStatement}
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

          <div className="flex gap-3">
            <Button
              onClick={handleNewStatement} // Use the new handler for fetching a new statement
              variant="outline"
              className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Nueva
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
        </div>
      </div>
    </div>
  );
}
