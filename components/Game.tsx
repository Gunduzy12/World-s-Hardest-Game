
import React, { useRef, useEffect } from 'react';
import type { LevelData, Vector2D, Wall, Obstacle, Coin } from '../types';
import { GAME_WIDTH, GAME_HEIGHT, PLAYER_SIZE, PLAYER_SPEED, COLORS } from '../constants';

interface GameProps {
  level: LevelData;
  onDeath: () => void;
  onComplete: (coinsCollected: number) => void;
  characterColor: string;
}

const Game: React.FC<GameProps> = ({ level, onDeath, onComplete, characterColor }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const animationFrameId = useRef<number | null>(null);

  const playerPosRef = useRef<Vector2D>({ ...level.start });
  const keysPressedRef = useRef<{ [key: string]: boolean }>({});
  const obstaclesRef = useRef<Obstacle[]>(JSON.parse(JSON.stringify(level.obstacles))); 
  const collectedCoinsRef = useRef<Set<number>>(new Set());

  const resetPlayerState = () => {
    playerPosRef.current = { ...level.start };
    collectedCoinsRef.current.clear();
    obstaclesRef.current = JSON.parse(JSON.stringify(level.obstacles));
    onDeath();
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

   
    ctx.fillStyle = COLORS.background;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    
    ctx.fillStyle = COLORS.startZone;
    ctx.fillRect(level.start.x - PLAYER_SIZE, 0, PLAYER_SIZE * 2, GAME_HEIGHT);
    ctx.fillStyle = COLORS.endZone;
    ctx.fillRect(level.end.x - PLAYER_SIZE, 0, PLAYER_SIZE * 2, GAME_HEIGHT);

    
    ctx.fillStyle = COLORS.wall;
    level.walls.forEach(wall => {
      ctx.fillRect(wall.x, wall.y, wall.width, wall.height);
    });
    
    
    ctx.fillStyle = COLORS.coin;
    level.coins.forEach(coin => {
      if (!collectedCoinsRef.current.has(coin.id)) {
        ctx.beginPath();
        ctx.arc(coin.pos.x, coin.pos.y, coin.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    
    ctx.fillStyle = COLORS.obstacle;
    obstaclesRef.current.forEach(obs => {
      ctx.beginPath();
      ctx.arc(obs.pos.x, obs.pos.y, obs.radius, 0, Math.PI * 2);
      ctx.fill();
    });

   
    ctx.fillStyle = characterColor;
    ctx.fillRect(playerPosRef.current.x - PLAYER_SIZE / 2, playerPosRef.current.y - PLAYER_SIZE / 2, PLAYER_SIZE, PLAYER_SIZE);
  };
  
  const update = () => {
    
    const player = playerPosRef.current;
    let dx = 0;
    let dy = 0;

    if (keysPressedRef.current['ArrowUp'] || keysPressedRef.current['w']) dy -= PLAYER_SPEED;
    if (keysPressedRef.current['ArrowDown'] || keysPressedRef.current['s']) dy += PLAYER_SPEED;
    if (keysPressedRef.current['ArrowLeft'] || keysPressedRef.current['a']) dx -= PLAYER_SPEED;
    if (keysPressedRef.current['ArrowRight'] || keysPressedRef.current['d']) dx += PLAYER_SPEED;
    
    player.x += dx;
    player.y += dy;

    
    player.x = Math.max(PLAYER_SIZE / 2, Math.min(GAME_WIDTH - PLAYER_SIZE / 2, player.x));
    player.y = Math.max(PLAYER_SIZE / 2, Math.min(GAME_HEIGHT - PLAYER_SIZE / 2, player.y));

    
    const playerRect = { x: player.x - PLAYER_SIZE/2, y: player.y - PLAYER_SIZE/2, width: PLAYER_SIZE, height: PLAYER_SIZE};
    level.walls.forEach(wall => {
        if (playerRect.x < wall.x + wall.width && playerRect.x + playerRect.width > wall.x && playerRect.y < wall.y + wall.height && playerRect.y + playerRect.height > wall.y) {
            player.x -= dx;
            player.y -= dy;
        }
    });


    
    obstaclesRef.current.forEach(obs => {
        if (obs.pattern === 'vertical') {
            obs.pos.y += obs.speed * obs.direction;
            if (obs.pos.y > obs.initialPos.y + obs.range.y || obs.pos.y < obs.initialPos.y) {
                obs.direction *= -1;
            }
        } else if (obs.pattern === 'horizontal') {
            obs.pos.x += obs.speed * obs.direction;
            if (obs.pos.x > obs.initialPos.x + obs.range.x || obs.pos.x < obs.initialPos.x) {
                obs.direction *= -1;
            }
        } else if (obs.pattern === 'circular') {
            obs.angle += obs.speed;
            obs.pos.x = obs.initialPos.x + Math.cos(obs.angle) * obs.range.x;
            obs.pos.y = obs.initialPos.y + Math.sin(obs.angle) * obs.range.x;
        }
    });
    
    
    obstaclesRef.current.forEach(obs => {
        const distX = Math.abs(obs.pos.x - player.x);
        const distY = Math.abs(obs.pos.y - player.y);

        if (distX > (PLAYER_SIZE / 2 + obs.radius) || distY > (PLAYER_SIZE / 2 + obs.radius)) {
            return;
        }
        if (distX <= (PLAYER_SIZE / 2) || distY <= (PLAYER_SIZE / 2)) {
            resetPlayerState();
            return;
        }

        const dxCorner = distX - PLAYER_SIZE / 2;
        const dyCorner = distY - PLAYER_SIZE / 2;
        if (dxCorner * dxCorner + dyCorner * dyCorner <= (obs.radius * obs.radius)) {
           resetPlayerState();
        }
    });
    
    
    level.coins.forEach(coin => {
        if (!collectedCoinsRef.current.has(coin.id)) {
            const dist = Math.hypot(player.x - coin.pos.x, player.y - coin.pos.y);
            if (dist < PLAYER_SIZE / 2 + coin.radius) {
                collectedCoinsRef.current.add(coin.id);
            }
        }
    });
    
    
    if (collectedCoinsRef.current.size === level.coins.length) {
      if (player.x > level.end.x - PLAYER_SIZE && player.x < level.end.x + PLAYER_SIZE) {
        onComplete(collectedCoinsRef.current.size);
      }
    }
  };

  const gameLoop = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    
    update();
    draw(ctx);
    
    animationFrameId.current = requestAnimationFrame(gameLoop);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressedRef.current[e.key] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressedRef.current[e.key] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    animationFrameId.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
    
  }, [level]);

  return <canvas ref={canvasRef} width={GAME_WIDTH} height={GAME_HEIGHT} className="rounded-md" />;
};

export default Game;
