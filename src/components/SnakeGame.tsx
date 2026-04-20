import { useState, useEffect, useCallback, useRef } from 'react';
import { Activity, RefreshCw, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, Direction } from '../types';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;
const MIN_SPEED = 60;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>(Direction.RIGHT);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case Direction.UP: newHead.y -= 1; break;
        case Direction.DOWN: newHead.y += 1; break;
        case Direction.LEFT: newHead.x -= 1; break;
        case Direction.RIGHT: newHead.x += 1; break;
      }

      if (
        newHead.x < 0 || 
        newHead.x >= GRID_SIZE || 
        newHead.y < 0 || 
        newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setSpeed((s) => Math.max(MIN_SPEED, s - SPEED_INCREMENT));
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused]);

  const generateFood = (currentSnake: Point[]) => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (currentSnake.some((s) => s.x === newFood.x && s.y === newFood.y));
    setFood(newFood);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (direction !== Direction.DOWN) setDirection(Direction.UP);
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (direction !== Direction.UP) setDirection(Direction.DOWN);
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (direction !== Direction.RIGHT) setDirection(Direction.LEFT);
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (direction !== Direction.LEFT) setDirection(Direction.RIGHT);
        break;
      case ' ':
        if (isGameOver) resetGame();
        else setIsPaused(prev => !prev);
        break;
    }
  }, [direction, isGameOver]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    const gameLoop = setInterval(moveSnake, speed);
    return () => clearInterval(gameLoop);
  }, [moveSnake, speed]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath(); ctx.moveTo(i * CELL_SIZE, 0); ctx.lineTo(i * CELL_SIZE, canvas.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * CELL_SIZE); ctx.lineTo(canvas.width, i * CELL_SIZE); ctx.stroke();
    }

    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00ffff' : '#ff00ff';
      if (isHead) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00ffff';
      } else {
        ctx.shadowBlur = 0;
      }
      ctx.fillRect(segment.x * CELL_SIZE + 1, segment.y * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2);
    });
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#fff';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#fff';
    ctx.fillRect(food.x * CELL_SIZE + 4, food.y * CELL_SIZE + 4, CELL_SIZE - 8, CELL_SIZE - 8);
    ctx.shadowBlur = 0;

  }, [snake, food]);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection(Direction.RIGHT);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setSpeed(INITIAL_SPEED);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex gap-4 items-center bg-black p-2 border-2 border-glitch-magenta">
        <div className="flex flex-col items-start px-4">
          <span className="text-[8px] uppercase tracking-widest text-glitch-magenta/40">METRIC::DATA_VAL</span>
          <span className="text-2xl font-black text-glitch-magenta glitch-text">
            {score.toString().padStart(6, '0')}
          </span>
        </div>
        <div className="w-1 h-12 bg-glitch-cyan" />
        <div className="flex flex-col items-start px-4">
          <span className="text-[8px] uppercase tracking-widest text-glitch-cyan/40">LIMIT::MAX_PEAK</span>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-glitch-cyan drop-shadow-[0_0_5px_rgba(0,255,255,0.5)]">
              {highScore.toString().padStart(6, '0')}
            </span>
          </div>
        </div>
      </div>

      <div className="relative border-4 border-glitch-cyan bg-black p-1 shadow-[0_0_20px_rgba(0,255,255,0.2)]">
        <canvas
          ref={canvasRef}
          width={GRID_SIZE * CELL_SIZE}
          height={GRID_SIZE * CELL_SIZE}
          className="filter contrast-125 brightness-110"
        />

        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center p-8 text-center border-2 border-glitch-magenta m-4"
            >
              {isGameOver ? (
                <div className="space-y-4">
                  <h2 className="text-4xl font-black text-glitch-magenta uppercase tracking-tighter glitch-text">
                    FATAL_ERR::COLLISION
                  </h2>
                  <p className="text-[10px] text-glitch-cyan/60 uppercase">CORE_DUMP: {score} OBJECTS_RECOVERED</p>
                  <button
                    onClick={resetGame}
                    className="flex items-center gap-2 px-8 py-3 bg-glitch-magenta text-black font-black uppercase text-xs hover:bg-glitch-cyan transition-all"
                  >
                    <RefreshCw className="w-4 h-4" />
                    RETRY_INITIALIZATION
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <h2 className="text-4xl font-black text-glitch-cyan uppercase tracking-tighter glitch-text">
                    PROCESS_HALTED
                  </h2>
                  <p className="text-[10px] text-glitch-magenta/40 uppercase">WAITING_FOR_SIGNAL [SPACE]</p>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="flex items-center gap-2 px-10 py-4 bg-glitch-cyan text-black font-black uppercase text-xs hover:bg-glitch-magenta transition-all"
                  >
                    <Play className="w-5 h-5 fill-black" />
                    RESUME_EXEC
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-glitch-cyan/30 text-[8px] font-black uppercase tracking-[0.4em] flex flex-col items-center gap-1">
        <span>INPUT_MAP: [WASD] {"->"} DIRECTIONAL_SHIFT</span>
        <span>SIG_INT: [SPACE] {"->"} PROCESS_TOGGLE</span>
      </div>
    </div>
  );
}
