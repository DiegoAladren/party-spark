"use client";

import React, { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    // Main Menu
    partyGames: "Party Spark",
    selectGame: "Select a Game",
    neverHaveIEver: "Never Have I Ever",
    whosMostLikely: "Who's Most Likely To",
    twoTruthsLie: "Two Truths & A Lie", 
    getToKnow: "Get to Know",
    
    // Player Setup
    addPlayers: "Add Players",
    playerName: "Player Name",
    addPlayer: "Add Player",
    startGame: "Start Game",
    minPlayers: "Need at least {{min}} players to play",
    
    // Game Actions
    nextTurn: "Next Turn",
    endGame: "End Game",
    backToMenu: "Back to Menu",
    
    // Never Have I Ever
    neverHaveIEverTitle: "Never Have I Ever",
    neverPrompt: "Never have I ever...",
    
    // Who's Most Likely
    whosMostLikelyTitle: "Who's Most Likely To",
    mostLikelyPrompt: "Who's most likely to...",
    vote: "Vote",
    votesLeft: "{{votes}} votes left",
    
    // Two Truths & A Lie
    twoTruthsTitle: "Two Truths & A Lie",
    truthsPrompt: "{{player}}, tell two truths and one lie!",
    
    // Get to Know
    getToKnowTitle: "Get to Know",
    getToKnowPrompt: "What is {{player}}'s...",
    
    // Common
    player: "Player",
    turn: "Turn",
    round: "Round"
  },
  es: {
    // Main Menu  
    partyGames: "Party Spark",
    selectGame: "Selecciona un Juego",
    neverHaveIEver: "Yo Nunca",
    whosMostLikely: "Quién Es Más Probable",
    twoTruthsLie: "Dos Verdades y Una Mentira",
    getToKnow: "Conocer Mejor",
    
    // Player Setup
    addPlayers: "Añade Jugadores", 
    playerName: "Nombre del Jugador",
    addPlayer: "Añadir Jugador",
    startGame: "Comenzar Juego",
    minPlayers: "Necesitas al menos {{min}} jugadores para jugar",
    
    // Game Actions
    nextTurn: "Siguiente Turno",
    endGame: "Terminar Juego", 
    backToMenu: "Volver al Menú",
    
    // Never Have I Ever
    neverHaveIEverTitle: "Yo Nunca",
    neverPrompt: "Yo nunca...",
    
    // Who's Most Likely
    whosMostLikelyTitle: "Quién Es Más Probable",
    mostLikelyPrompt: "¿Quién es más probable que...",
    vote: "Votar",
    votesLeft: "{{votes}} votos restantes",
    
    // Two Truths & A Lie
    twoTruthsTitle: "Dos Verdades y Una Mentira", 
    truthsPrompt: "{{player}}, ¡di dos verdades y una mentira!",
    
    // Get to Know
    getToKnowTitle: "Conocer Mejor",
    getToKnowPrompt: "¿{{player}}, cuál es ...",
    
    // Common
    player: "Jugadores",
    turn: "Turno", 
    round: "Ronda"
  }
};

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  
  const t = (key, replacements = {}) => {
    let text = translations[language][key] || key;
    Object.keys(replacements).forEach(replace => {
      text = text.replace(`{{${replace}}}`, replacements[replace]);
    });
    return text;
  };
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};