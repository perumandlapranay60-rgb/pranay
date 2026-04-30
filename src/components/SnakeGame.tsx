/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Play, Pause } from 'lucide-react';
import { Point, Direction } from '../types';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('UP');
  const [nextDirection, setNextDirection] = useState<Direction>('UP');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const gameLoopRef = useRef<number | null>(null);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isColliding = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isColliding) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }]);
    setFood(generateFood([{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }]));
    setDirection('UP');
    setNextDirection('UP');
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setSpeed(INITIAL_SPEED);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      setDirection(nextDirection);
      switch (nextDirection) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Border collision
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => {
          const newScore = s + 10;
          if (newScore > highScore) setHighScore(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
        setSpeed((s) => Math.max(70, s - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [isGameOver, isPaused, food, nextDirection, generateFood, highScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setNextDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setNextDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setNextDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setNextDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [moveSnake, speed]);

  return (
    <div id="snake-game-container" className="relative flex flex-col items-center gap-6">
      <div className="flex justify-between w-full max-w-[400px] px-2 mb-2">
        <div className="flex flex-col">
          <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Score</span>
          <span className="text-3xl font-black text-white font-mono leading-none tracking-tighter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">High Score</span>
          <div className="flex items-center gap-2">
            <Trophy size={14} className="text-fuchsia-500" />
            <span className="text-xl font-bold text-fuchsia-100 font-mono leading-none tracking-tighter">
              {highScore.toString().padStart(4, '0')}
            </span>
          </div>
        </div>
      </div>

      <div 
        id="game-board"
        className="relative bg-slate-900 border-2 border-slate-700/50 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.1)]"
        style={{ width: 400, height: 400 }}
      >
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-5">
           {Array.from({ length: 400 }).map((_, i) => (
             <div key={i} className="border-[0.5px] border-slate-100" />
           ))}
        </div>

        {/* Snake */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            className={`absolute rounded-sm ${i === 0 ? 'bg-cyan-400 z-10 shadow-[0_0_15px_rgba(34,211,238,0.8)]' : 'bg-cyan-600/60'}`}
            initial={false}
            animate={{ 
              left: `${(segment.x / GRID_SIZE) * 100}%`,
              top: `${(segment.y / GRID_SIZE) * 100}%`,
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            style={{ 
              width: `${100 / GRID_SIZE}%`, 
              height: `${100 / GRID_SIZE}%`,
              borderRadius: i === 0 ? '4px' : '2px'
            }}
          />
        ))}

        {/* Food */}
        <motion.div
          className="absolute bg-fuchsia-500 rounded-full shadow-[0_0_20px_rgba(217,70,239,0.8)]"
          animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ 
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            width: `${100 / GRID_SIZE}%`, 
            height: `${100 / GRID_SIZE}%`,
          }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center gap-6"
            >
              {isGameOver ? (
                <>
                  <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-fuchsia-600 uppercase tracking-tighter italic">GAME OVER</h2>
                  <button 
                    onClick={resetGame}
                    className="group relative px-8 py-3 bg-white text-slate-950 font-bold rounded-lg overflow-hidden transition-all hover:scale-105 active:scale-95"
                    id="retry-button"
                  >
                    <div className="absolute inset-0 bg-cyan-400 opacity-0 group-hover:opacity-10 transition-opacity" />
                    <div className="flex items-center gap-2">
                       <RefreshCw size={20} />
                       <span>TRY AGAIN</span>
                    </div>
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-bold text-white uppercase tracking-widest flex items-center gap-3">
                    <Pause size={32} fill="currentColor" /> PAUSED
                  </h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="px-8 py-3 bg-cyan-500 text-slate-950 font-bold rounded-lg flex items-center gap-2 hover:bg-cyan-400 transition-all"
                    id="continue-button"
                  >
                    <Play size={20} fill="currentColor" />
                    <span>CONTINUE</span>
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-[11px] font-medium text-slate-500 flex gap-4 uppercase tracking-[0.2em]">
        <div className="flex items-center gap-2">
          <kbd className="px-2 py-1 bg-slate-800 rounded text-slate-300 font-mono">ARROWS</kbd>
          <span>MOVE</span>
        </div>
        <div className="flex items-center gap-2">
          <kbd className="px-2 py-1 bg-slate-800 rounded text-slate-300 font-mono">SPACE</kbd>
          <span>PAUSE</span>
        </div>
      </div>
    </div>
  );
}
