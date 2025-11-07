"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Home, RotateCcw, HelpCircle } from 'lucide-react';
import { useLanguage } from '@/app/components/LanguageContext';

const getToKnowQuestions = {
  en: [
    "favorite food",
    "biggest fear",
    "dream vacation destination",
    "favorite movie",
    "childhood nickname",
    "secret talent",
    "favorite color",
    "dream job",
    "biggest pet peeve",
    "favorite season",
    "most embarrassing moment",
    "favorite song",
    "hidden hobby",
    "favorite childhood memory",
    "dream car",
    "favorite book",
    "weirdest habit",
    "favorite pizza topping",
    "biggest accomplishment",
    "favorite superhero"
  ],
  es: [
  ]
};

export default function GetToKnow({ players, onEndGame }) {
  const { t, language } = useLanguage();
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [usedQuestions, setUsedQuestions] = useState([]);

  // This helper function is pure: it takes the current state of usedQuestions
  // and returns the next question along with the proposed new state for usedQuestions.
  // It does not directly modify state.
  const getNextQuestionState = React.useCallback((currentUsedQuestions) => {
    const allQuestions = getToKnowQuestions[language];
    let availableQuestions = allQuestions.filter(q => !currentUsedQuestions.includes(q));

    if (availableQuestions.length === 0) {
      // If all questions for the current language have been used, reset the list
      // and pick a new question from all available questions.
      const newQuestion = allQuestions[Math.floor(Math.random() * allQuestions.length)];
      return { question: newQuestion, nextUsedQuestions: [newQuestion] };
    } else {
      // Otherwise, pick a question from the remaining available questions.
      const newQuestion = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
      return { question: newQuestion, nextUsedQuestions: [...currentUsedQuestions, newQuestion] };
    }
  }, [language]); // Dependency array includes 'language' because 'getToKnowQuestions[language]' changes.

  // This effect runs when the 'language' changes.
  // Its purpose is to initialize the 'currentQuestion' and 'usedQuestions' for the new language.
  React.useEffect(() => {
    const allQuestions = getToKnowQuestions[language];
    const initialQuestion = allQuestions[Math.floor(Math.random() * allQuestions.length)];
    setCurrentQuestion(initialQuestion);
    setUsedQuestions([initialQuestion]); // Initialize used questions with the first one for the new language.
  }, [language]); // Only depends on 'language' to prevent infinite loops and ensure correct re-initialization.

  // This handler updates both currentQuestion and usedQuestions state.
  // It uses a functional update for setUsedQuestions to ensure it always uses the latest state.
  const handleNewQuestion = React.useCallback(() => {
    setUsedQuestions(prevUsedQuestions => {
      const { question, nextUsedQuestions } = getNextQuestionState(prevUsedQuestions);
      setCurrentQuestion(question); // Update the displayed question
      return nextUsedQuestions; // Return the new array for usedQuestions
    });
  }, [getNextQuestionState]); // Depends on 'getNextQuestionState' which itself is memoized.

  const nextTurn = () => {
    setCurrentPlayer((prevPlayer) => (prevPlayer + 1) % players.length);
    handleNewQuestion(); // Get a new question for the next player
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4">
      <div className="max-w-md mx-auto pt-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">{t('getToKnowTitle')}</h1>
          <p className="text-white/70">{t('turn').toLowerCase()} de {players[currentPlayer]}</p>
        </motion.div>

        <motion.div
          key={`${currentPlayer}-${currentQuestion}`} // Key for re-animating card content on question/player change
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
            <CardContent className="p-8 text-center">
              <div className="text-6xl mb-4">🤓</div>
              <p className="text-gray-600 text-lg mb-4">
                {t('getToKnowPrompt', { player: players[currentPlayer] })}
              </p>
              <p className="text-2xl font-bold text-gray-800 leading-relaxed mb-4">
                {currentQuestion}?
              </p>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-700">
                  <HelpCircle className="w-4 h-4 inline mr-1" />
                  Los otros jugadores tienen que adivinar la respuesta
                </p>
              </div>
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
              onClick={handleNewQuestion} // Use the new handler for getting a fresh question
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
