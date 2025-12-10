
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Play, RotateCcw, Volume2, VolumeX, Trophy, Heart } from 'lucide-react';

interface GameState {
  isPlaying: boolean;
  score: number;
  lives: number;
  gameOver: boolean;
  highScore: number;
  muted: boolean;
}

interface Item {
  x: number;
  y: number;
  type: 'croissant' | 'cookie' | 'tea' | 'burnt';
  speed: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

export const BakeryGame: React.FC = () => {
  const { t, language } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);
  
  // Game Refs for loop (avoid state updates in 60fps loop)
  const basketRef = useRef({ x: 0, width: 80, height: 50 });
  const itemsRef = useRef<Item[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const lastSpawnTime = useRef(0);
  const spawnRate = useRef(1000);
  const globalSpeedMultiplier = useRef(1);
  const slowMotionTimer = useRef(0);
  const scoreRef = useRef(0);
  
  // React State for UI
  const [gameState, setGameState] = useState<GameState>({
    isPlaying: false,
    score: 0,
    lives: 3,
    gameOver: false,
    highScore: parseInt(localStorage.getItem('tafarnout_highscore') || '0'),
    muted: false
  });

  // Init Audio Context lazily
  const audioCtxRef = useRef<AudioContext | null>(null);

  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  const playSound = (type: 'catch' | 'bonus' | 'bad' | 'powerup') => {
    if (gameState.muted || !audioCtxRef.current) return;

    const ctx = audioCtxRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'catch') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.1);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'bonus') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.1);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === 'powerup') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(200, now);
      osc.frequency.linearRampToValueAtTime(600, now + 0.3);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.linearRampToValueAtTime(0, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'bad') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(50, now + 0.3);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  };

  const spawnItem = (canvasWidth: number) => {
    const types: Item['type'][] = ['croissant', 'croissant', 'croissant', 'cookie', 'cookie', 'burnt', 'burnt', 'tea'];
    // Weighted random
    const type = types[Math.floor(Math.random() * types.length)];
    const margin = 30;
    
    // Base speed varies by type
    let speed = 2;
    if (type === 'cookie') speed = 3;
    if (type === 'tea') speed = 4;
    if (type === 'burnt') speed = 2.5;

    itemsRef.current.push({
      x: Math.random() * (canvasWidth - margin * 2) + margin,
      y: -50,
      type,
      speed
    });
  };

  const createExplosion = (x: number, y: number, color: string) => {
    for (let i = 0; i < 10; i++) {
      particlesRef.current.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 5,
        vy: (Math.random() - 0.5) * 5,
        life: 1.0,
        color
      });
    }
  };

  const startGame = () => {
    initAudio();
    setGameState(prev => ({ ...prev, isPlaying: true, gameOver: false, score: 0, lives: 3 }));
    scoreRef.current = 0;
    itemsRef.current = [];
    particlesRef.current = [];
    globalSpeedMultiplier.current = 1;
    slowMotionTimer.current = 0;
    
    if (canvasRef.current) {
        basketRef.current.x = canvasRef.current.width / 2 - basketRef.current.width / 2;
    }
  };

  const handleInput = (direction: 'left' | 'right', canvasWidth: number) => {
    const speed = 20; // Basket speed
    if (direction === 'left') {
      basketRef.current.x = Math.max(0, basketRef.current.x - speed);
    } else {
      basketRef.current.x = Math.min(canvasWidth - basketRef.current.width, basketRef.current.x + speed);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize handler
    const resize = () => {
      if (containerRef.current && canvas) {
        canvas.width = Math.min(containerRef.current.clientWidth, 600);
        canvas.height = Math.min(window.innerHeight * 0.6, 600);
      }
    };
    resize();
    window.addEventListener('resize', resize);

    // Controls
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!gameState.isPlaying) return;
      if (e.key === 'ArrowLeft') handleInput('left', canvas.width);
      if (e.key === 'ArrowRight') handleInput('right', canvas.width);
    };
    window.addEventListener('keydown', handleKeyDown);

    // Touch Controls handled via overlay div

    let startTime = performance.now();

    const loop = (time: number) => {
      if (!gameState.isPlaying) return;
      
      const deltaTime = time - startTime;
      // Cap delta time to avoid huge jumps if tab was inactive
      const safeDelta = Math.min(deltaTime, 50); 
      startTime = time;

      // Clear
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // --- Logic ---
      
      // Increase difficulty over time
      globalSpeedMultiplier.current += 0.0001;
      
      // Handle Slow Motion
      let currentTimeScale = 1;
      if (slowMotionTimer.current > 0) {
        slowMotionTimer.current -= safeDelta;
        currentTimeScale = 0.5;
        // Visual indicator for slow motion
        ctx.fillStyle = 'rgba(212, 163, 115, 0.1)';
        ctx.fillRect(0,0, canvas.width, canvas.height);
      }

      // Spawn
      if (time - lastSpawnTime.current > (spawnRate.current / globalSpeedMultiplier.current)) {
        spawnItem(canvas.width);
        lastSpawnTime.current = time;
      }

      // Update Items
      for (let i = itemsRef.current.length - 1; i >= 0; i--) {
        const item = itemsRef.current[i];
        item.y += item.speed * globalSpeedMultiplier.current * currentTimeScale;

        // Collision Check
        const hitBasket = 
          item.y + 30 > canvas.height - 60 && 
          item.y < canvas.height - 10 &&
          item.x + 30 > basketRef.current.x && 
          item.x < basketRef.current.x + basketRef.current.width;

        if (hitBasket) {
          if (item.type === 'burnt') {
            playSound('bad');
            setGameState(prev => {
              const newLives = prev.lives - 1;
              if (newLives <= 0) return { ...prev, isPlaying: false, gameOver: true };
              return { ...prev, lives: newLives };
            });
            createExplosion(item.x, item.y, '#555');
          } else {
            // Scoring
            let points = 0;
            let color = '#FFF';
            if (item.type === 'croissant') { points = 10; color = '#D4A373'; playSound('catch'); }
            if (item.type === 'cookie') { points = 20; color = '#A4482D'; playSound('bonus'); }
            if (item.type === 'tea') { points = 50; color = '#4CAF50'; playSound('powerup'); slowMotionTimer.current = 5000; }
            
            scoreRef.current += points;
            setGameState(prev => ({ ...prev, score: scoreRef.current }));
            createExplosion(item.x, item.y, color);
          }
          itemsRef.current.splice(i, 1);
          continue;
        }

        // Remove if off screen
        if (item.y > canvas.height) {
          itemsRef.current.splice(i, 1);
        }
      }

      // Update Particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.05;
        if (p.life <= 0) particlesRef.current.splice(i, 1);
      }

      // --- Draw ---

      // Draw Basket
      ctx.fillStyle = '#8B5E3C';
      // Basket body
      ctx.beginPath();
      ctx.roundRect(basketRef.current.x, canvas.height - 50, basketRef.current.width, 40, [0, 0, 10, 10]);
      ctx.fill();
      // Basket rim
      ctx.fillStyle = '#6D4C41';
      ctx.fillRect(basketRef.current.x - 5, canvas.height - 50, basketRef.current.width + 10, 8);

      // Draw Items
      ctx.font = '30px sans-serif';
      ctx.textAlign = 'center';
      itemsRef.current.forEach(item => {
        let emoji = '';
        if (item.type === 'croissant') emoji = '🥐';
        else if (item.type === 'cookie') emoji = '🍪';
        else if (item.type === 'tea') emoji = '🍵';
        else if (item.type === 'burnt') emoji = '⚫';
        
        ctx.fillText(emoji, item.x, item.y);
      });

      // Draw Particles
      particlesRef.current.forEach(p => {
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      requestRef.current = requestAnimationFrame(() => loop(performance.now()));
    };

    if (gameState.isPlaying) {
      requestRef.current = requestAnimationFrame(() => loop(performance.now()));
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', handleKeyDown);
      cancelAnimationFrame(requestRef.current);
    };
  }, [gameState.isPlaying]);

  // Handle Game Over High Score
  useEffect(() => {
    if (gameState.gameOver) {
      if (gameState.score > gameState.highScore) {
        setGameState(prev => ({ ...prev, highScore: prev.score }));
        localStorage.setItem('tafarnout_highscore', gameState.score.toString());
      }
    }
  }, [gameState.gameOver]);

  // Touch handlers
  const handleTouch = (e: React.TouchEvent) => {
    if (!gameState.isPlaying || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const touchX = e.touches[0].clientX - rect.left;
    const centerX = rect.width / 2;
    
    // Simple steering: tap left side or right side
    handleInput(touchX < centerX ? 'left' : 'right', rect.width);
  };

  return (
    <div className="bg-tafarnout-base min-h-screen pt-32 pb-12 flex flex-col items-center justify-center font-sans">
      
      <div className="container mx-auto px-4 text-center">
        <h1 className="font-serif text-4xl md:text-5xl text-tafarnout-dark mb-2">{t.game.title}</h1>
        <p className="text-stone-600 mb-8">{t.game.subtitle}</p>

        <div className="relative max-w-[600px] mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-tafarnout-secondary/30" ref={containerRef}>
          
          {/* Canvas Layer */}
          <canvas 
            ref={canvasRef} 
            className="block w-full bg-[#FFF8F0] cursor-pointer"
            onTouchStart={handleTouch}
          />
          
          {/* UI Overlay */}
          <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-start pointer-events-none">
            <div className="flex flex-col items-start gap-1">
              <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-stone-100 flex items-center gap-2">
                <Trophy size={16} className="text-yellow-500" />
                <span className="font-bold text-tafarnout-dark">{t.game.score}: {gameState.score}</span>
              </div>
              <div className="bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-stone-100 text-xs text-stone-500">
                {t.game.best}: {gameState.highScore}
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
                <div className="flex gap-1">
                    {[...Array(3)].map((_, i) => (
                        <Heart 
                            key={i} 
                            size={24} 
                            className={`${i < gameState.lives ? 'fill-red-500 text-red-500' : 'fill-stone-200 text-stone-200'}`} 
                        />
                    ))}
                </div>
                <button 
                  onClick={() => setGameState(p => ({...p, muted: !p.muted}))}
                  className="bg-white/80 p-2 rounded-full hover:bg-white pointer-events-auto transition-colors"
                >
                    {gameState.muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
            </div>
          </div>

          {/* Menus */}
          {(!gameState.isPlaying && !gameState.gameOver) && (
            <div className="absolute inset-0 bg-tafarnout-dark/10 backdrop-blur-[2px] flex items-center justify-center p-6">
                <div className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-sm w-full animate-fade-in-up">
                    <h2 className="font-serif text-3xl text-tafarnout-dark mb-4">Ready to Bake?</h2>
                    <div className="space-y-2 mb-8 text-sm text-stone-600">
                        <p className="flex items-center justify-center gap-2">🥐 = 10pts</p>
                        <p className="flex items-center justify-center gap-2">🍪 = 20pts</p>
                        <p className="flex items-center justify-center gap-2">🍵 = Slow Time</p>
                        <p className="flex items-center justify-center gap-2 text-red-500">⚫ = Avoid!</p>
                    </div>
                    <div className="text-xs text-stone-400 mb-6 hidden md:block">{t.game.desktopInst}</div>
                    <div className="text-xs text-stone-400 mb-6 md:hidden">{t.game.mobileInst}</div>
                    
                    <button 
                        onClick={startGame}
                        className="w-full bg-tafarnout-primary text-white py-3 rounded-xl font-bold hover:bg-tafarnout-accent transition-all flex items-center justify-center gap-2"
                    >
                        <Play size={20} /> {t.game.startBtn}
                    </button>
                </div>
            </div>
          )}

          {gameState.gameOver && (
            <div className="absolute inset-0 bg-red-900/10 backdrop-blur-[2px] flex items-center justify-center p-6">
                <div className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-sm w-full animate-fade-in-up">
                    <h2 className="font-serif text-3xl text-tafarnout-dark mb-2">{t.game.gameOver}</h2>
                    <p className="text-stone-500 mb-6">Great effort, Chef!</p>
                    
                    <div className="bg-tafarnout-base p-4 rounded-xl mb-8">
                        <div className="text-4xl font-bold text-tafarnout-primary mb-1">{gameState.score}</div>
                        <div className="text-xs uppercase tracking-widest text-stone-500">{t.game.score}</div>
                    </div>

                    <button 
                        onClick={startGame}
                        className="w-full bg-tafarnout-secondary text-tafarnout-dark py-3 rounded-xl font-bold hover:bg-tafarnout-primary hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                        <RotateCcw size={20} /> {t.game.playAgain}
                    </button>
                </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
