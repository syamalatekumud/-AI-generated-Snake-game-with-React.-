import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, Direction } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const INITIAL_SPEED = 150;

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE ||
        prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood, score, highScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused((p) => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, INITIAL_SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPaused, isGameOver, moveSnake]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-black border-2 border-[#0ff] shadow-[0_0_20px_rgba(0,255,255,0.3)] relative">
      <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-[#f0f]" />
      <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-[#f0f]" />

      <div className="flex justify-between w-full px-4">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-[#0ff]/60">_SCORE</span>
          <span className="text-4xl font-black text-[#0ff] drop-shadow-[2px_2px_0_#f0f]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-[#f0f]/60">_HIGH_SCORE</span>
          <span className="text-4xl font-black text-[#f0f] drop-shadow-[2px_2px_0_#0ff]">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div 
        className="relative bg-[#000] border-4 border-[#333] overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Grid lines */}
        <div className="absolute inset-0 pointer-events-none opacity-20" 
          style={{ 
            backgroundImage: 'linear-gradient(to right, #222 1px, transparent 1px), linear-gradient(to bottom, #222 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }} 
        />

        {/* Snake */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            initial={false}
            animate={{ 
              gridColumnStart: segment.x + 1, 
              gridRowStart: segment.y + 1,
              backgroundColor: i === 0 ? '#0ff' : '#0aa',
              boxShadow: i === 0 ? '0 0 15px #0ff' : 'none'
            }}
            className="border border-black"
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{ 
            gridColumnStart: food.x + 1, 
            gridRowStart: food.y + 1,
            backgroundColor: ['#f0f', '#fff', '#f0f'],
            scale: [1, 1.3, 1],
          }}
          transition={{ repeat: Infinity, duration: 0.1 }}
          className="shadow-[0_0_15px_#f0f]"
        />

        {/* Overlays */}
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-[#000]/90 z-20 border-4 border-[#f0f]"
            >
              {isGameOver ? (
                <>
                  <h2 className="text-5xl font-black text-[#f0f] mb-6 tracking-tighter uppercase glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
                  <button 
                    onClick={resetGame}
                    className="px-10 py-4 bg-[#0ff] text-black font-black uppercase tracking-widest hover:bg-[#fff] transition-colors border-b-4 border-r-4 border-[#f0f] active:translate-x-1 active:translate-y-1 active:border-0"
                  >
                    REBOOT_SYSTEM
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-5xl font-black text-[#0ff] mb-6 tracking-tighter uppercase glitch-text" data-text="INTERRUPT">INTERRUPT</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="px-10 py-4 bg-[#f0f] text-white font-black uppercase tracking-widest hover:bg-[#fff] hover:text-black transition-colors border-b-4 border-r-4 border-[#0ff] active:translate-x-1 active:translate-y-1 active:border-0"
                  >
                    RESUME_PROCESS
                  </button>
                  <p className="mt-6 text-[#0ff]/40 text-[10px] uppercase tracking-[0.3em]">_Awaiting_User_Input</p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 gap-2 w-full max-w-[180px]">
        <div />
        <button onClick={() => direction !== 'DOWN' && setDirection('UP')} className="p-4 bg-[#111] border border-[#0ff]/30 hover:bg-[#0ff] hover:text-black transition-all">^</button>
        <div />
        <button onClick={() => direction !== 'RIGHT' && setDirection('LEFT')} className="p-4 bg-[#111] border border-[#0ff]/30 hover:bg-[#0ff] hover:text-black transition-all">&lt;</button>
        <button onClick={() => direction !== 'UP' && setDirection('DOWN')} className="p-4 bg-[#111] border border-[#0ff]/30 hover:bg-[#0ff] hover:text-black transition-all">v</button>
        <button onClick={() => direction !== 'LEFT' && setDirection('RIGHT')} className="p-4 bg-[#111] border border-[#0ff]/30 hover:bg-[#0ff] hover:text-black transition-all">&gt;</button>
      </div>
    </div>
  );
};
