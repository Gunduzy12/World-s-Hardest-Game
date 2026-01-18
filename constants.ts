
import type { LevelData, Obstacle, Character } from './types';

export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 600;

export const PLAYER_SIZE = 20;
export const PLAYER_SPEED = 4;

export const OBSTACLE_RADIUS = 8;
export const COIN_RADIUS = 6;

export const COLORS = {
  background: '#E0E0E0', 
  wall: '#A0A0A0', 
  player: '#FF4136', 
  obstacle: '#0074D9', 
  coin: '#FFDC00', 
  startZone: '#2ECC40', 
  endZone: '#2ECC40', 
  text: '#111111',
};

export const CHARACTERS: Character[] = [
  { id: 0, name: 'Default', cost: 0, color: '#FF4136' },
  { id: 1, name: 'Grape', cost: 15, color: '#B10DC9' },
  { id: 2, name: 'Aqua', cost: 15, color: '#7FDBFF' },
  { id: 3, name: 'Tangerine', cost: 40, color: '#FF851B' },
  { id: 4, name: 'Lime', cost: 40, color: '#01FF70' },
  { id: 5, name: 'Silver', cost: 80, color: '#DDDDDD' },
];

export const LEVELS: LevelData[] = [
  {
    id: 1,
    start: { x: 50, y: 300 },
    end: { x: 750, y: 300 },
    walls: [
      { x: 100, y: 0, width: 20, height: 250 },
      { x: 100, y: 350, width: 20, height: 250 },
    ],
    
    obstacles: Array.from({ length: 4 }, (_, i): Obstacle => ({
      id: i,
      pos: { x: 200 + i * 150, y: 100 },
      initialPos: { x: 200 + i * 150, y: 100 },
      radius: OBSTACLE_RADIUS,
      pattern: 'vertical',
      speed: 2 + i * 0.5,
      range: { x: 0, y: 400 },
      direction: 1,
      angle: 0,
    })),
    coins: [],
  },
  {
    id: 2,
    start: { x: 50, y: 300 },
    end: { x: 750, y: 300 },
    walls: [
        {x: 150, y: 150, width: 500, height: 20},
        {x: 150, y: 430, width: 500, height: 20},
    ],
    
    obstacles: Array.from({ length: 8 }, (_, i): Obstacle => ({
        id: i,
        pos: { x: 200 + i * 60, y: 180 },
        initialPos: { x: 200 + i * 60, y: 180 },
        radius: OBSTACLE_RADIUS,
        pattern: 'vertical',
        speed: 2.5,
        range: { x: 0, y: 240 },
        direction: i % 2 === 0 ? 1 : -1,
        angle: 0,
      })),
    coins: [
      { id: 0, pos: { x: 250, y: 300 }, radius: COIN_RADIUS },
      { id: 1, pos: { x: 400, y: 300 }, radius: COIN_RADIUS },
      { id: 2, pos: { x: 550, y: 300 }, radius: COIN_RADIUS },
    ],
  },
  {
    id: 3,
    start: { x: 400, y: 550 },
    end: { x: 400, y: 50 },
    walls: [
      {x: 0, y: 290, width: 350, height: 20},
      {x: 450, y: 290, width: 350, height: 20},
    ],
    obstacles: [
       { id: 0, pos: { x: 200, y: 450 }, initialPos: { x: 200, y: 450 }, radius: OBSTACLE_RADIUS, pattern: 'circular', speed: 0.03, range: { x: 100, y: 0 }, direction: 1, angle: 0 },
       { id: 1, pos: { x: 600, y: 450 }, initialPos: { x: 600, y: 450 }, radius: OBSTACLE_RADIUS, pattern: 'circular', speed: 0.03, range: { x: 100, y: 0 }, direction: 1, angle: Math.PI },
       { id: 2, pos: { x: 200, y: 150 }, initialPos: { x: 200, y: 150 }, radius: OBSTACLE_RADIUS, pattern: 'circular', speed: -0.04, range: { x: 80, y: 0 }, direction: 1, angle: 0 },
       { id: 3, pos: { x: 600, y: 150 }, initialPos: { x: 600, y: 150 }, radius: OBSTACLE_RADIUS, pattern: 'circular', speed: -0.04, range: { x: 80, y: 0 }, direction: 1, angle: Math.PI },
       { id: 4, pos: { x: 400, y: 300 }, initialPos: { x: 400, y: 300 }, radius: OBSTACLE_RADIUS, pattern: 'horizontal', speed: 5, range: {x: 300, y: 0}, direction: 1, angle: 0}
    ],
    coins: [
      { id: 0, pos: { x: 100, y: 450 }, radius: COIN_RADIUS },
      { id: 1, pos: { x: 700, y: 450 }, radius: COIN_RADIUS },
      { id: 2, pos: { x: 100, y: 150 }, radius: COIN_RADIUS },
      { id: 3, pos: { x: 700, y: 150 }, radius: COIN_RADIUS },
      { id: 4, pos: { x: 400, y: 500 }, radius: COIN_RADIUS },
      { id: 5, pos: { x: 400, y: 100 }, radius: COIN_RADIUS },
    ],
  },
  { // Level 4: The Squeeze
    id: 4,
    start: { x: 400, y: 550 },
    end: { x: 400, y: 50 },
    walls: [
      { x: 300, y: 0, width: 20, height: 600 },
      { x: 480, y: 0, width: 20, height: 600 },
    ],
    obstacles: Array.from({ length: 6 }, (_, i): Obstacle => ({
      id: i,
      pos: { x: 320, y: 80 + i * 80 },
      initialPos: { x: 320, y: 80 + i * 80 },
      radius: OBSTACLE_RADIUS,
      pattern: 'horizontal',
      speed: 3 + Math.random() * 2,
      range: { x: 140, y: 0 },
      direction: i % 2 === 0 ? 1 : -1,
      angle: 0,
    })),
    coins: [
      { id: 0, pos: { x: 400, y: 450 }, radius: COIN_RADIUS },
      { id: 1, pos: { x: 400, y: 300 }, radius: COIN_RADIUS },
      { id: 2, pos: { x: 400, y: 150 }, radius: COIN_RADIUS },
    ],
  },
  { // Level 5: The Maze
    id: 5,
    start: { x: 50, y: 50 },
    end: { x: 750, y: 550 },
    walls: [
      { x: 100, y: 0, width: 20, height: 400 },
      { x: 100, y: 500, width: 20, height: 100 },
      { x: 200, y: 100, width: 20, height: 400 },
      { x: 200, y: 0, width: 500, height: 20 },
      { x: 300, y: 200, width: 20, height: 400 },
      { x: 400, y: 100, width: 20, height: 400 },
      { x: 500, y: 200, width: 20, height: 400 },
      { x: 600, y: 100, width: 20, height: 400 },
      { x: 700, y: 100, width: 80, height: 20 },
    ],
    obstacles: [
      { id: 0, pos: { x: 150, y: 450 }, initialPos: { x: 150, y: 100 }, radius: OBSTACLE_RADIUS, pattern: 'vertical', speed: 3, range: { x: 0, y: 350 }, direction: 1, angle: 0 },
      { id: 1, pos: { x: 350, y: 150 }, initialPos: { x: 350, y: 150 }, radius: OBSTACLE_RADIUS, pattern: 'horizontal', speed: 4, range: { x: 300, y: 0 }, direction: 1, angle: 0 },
      { id: 2, pos: { x: 550, y: 500 }, initialPos: { x: 250, y: 500 }, radius: OBSTACLE_RADIUS, pattern: 'horizontal', speed: 5, range: { x: 300, y: 0 }, direction: -1, angle: 0 },
    ],
    coins: [
      { id: 0, pos: { x: 250, y: 50 }, radius: COIN_RADIUS },
      { id: 1, pos: { x: 450, y: 550 }, radius: COIN_RADIUS },
      { id: 2, pos: { x: 650, y: 50 }, radius: COIN_RADIUS },
    ],
  },
  { // Level 6: Pinball
    id: 6,
    start: { x: 100, y: 300 },
    end: { x: 700, y: 300 },
    walls: [
        {x: 380, y: 200, width: 40, height: 200}
    ],
    obstacles: [
       ...Array.from({ length: 4 }, (_, i): Obstacle => ({ id: i, pos: { x: 250, y: 150 + i * 100 }, initialPos: { x: 250, y: 150 + i * 100 }, radius: OBSTACLE_RADIUS, pattern: 'circular', speed: 0.05, range: { x: 50, y: 0 }, direction: 1, angle: i * (Math.PI / 2) })),
       ...Array.from({ length: 4 }, (_, i): Obstacle => ({ id: i + 4, pos: { x: 550, y: 150 + i * 100 }, initialPos: { x: 550, y: 150 + i * 100 }, radius: OBSTACLE_RADIUS, pattern: 'circular', speed: -0.05, range: { x: 50, y: 0 }, direction: 1, angle: i * (Math.PI / 2) })),
       { id: 8, pos: { x: 400, y: 100 }, initialPos: { x: 400, y: 100 }, radius: OBSTACLE_RADIUS, pattern: 'vertical', speed: 4, range: { x: 0, y: 400 }, direction: 1, angle: 0 },
    ],
    coins: [
      { id: 0, pos: { x: 250, y: 300 }, radius: COIN_RADIUS },
      { id: 1, pos: { x: 550, y: 300 }, radius: COIN_RADIUS },
    ],
  },
  { // Level 7: The Gauntlet
    id: 7,
    start: { x: 50, y: 300 },
    end: { x: 750, y: 300 },
    walls: [
        {x: 0, y: 200, width: 800, height: 20},
        {x: 0, y: 380, width: 800, height: 20},
    ],
    obstacles: Array.from({ length: 12 }, (_, i): Obstacle => ({
      id: i,
      pos: { x: 150 + i * 50, y: 230 + (i % 2 === 0 ? 0 : 120) },
      initialPos: { x: 150 + i * 50, y: 230 },
      radius: OBSTACLE_RADIUS,
      pattern: 'vertical',
      speed: 4,
      range: { x: 0, y: 120 },
      direction: i % 2 === 0 ? 1 : -1,
      angle: 0,
    })),
    coins: [],
  },
  { // Level 8: The Clock
    id: 8,
    start: { x: 100, y: 100 },
    end: { x: 700, y: 500 },
    walls: [
        {x: 0, y: 0, width: 200, height: 20},
        {x: 0, y: 0, width: 20, height: 200},
        {x: 600, y: 0, width: 200, height: 20},
        {x: 780, y: 0, width: 20, height: 200},
        {x: 0, y: 580, width: 200, height: 20},
        {x: 0, y: 400, width: 20, height: 200},
        {x: 600, y: 580, width: 200, height: 20},
        {x: 780, y: 400, width: 20, height: 200},
    ],
    obstacles: [
       { id: 0, pos: { x: 400, y: 300 }, initialPos: { x: 400, y: 300 }, radius: OBSTACLE_RADIUS, pattern: 'circular', speed: 0.02, range: { x: 200, y: 0 }, direction: 1, angle: 0 },
       { id: 1, pos: { x: 400, y: 300 }, initialPos: { x: 400, y: 300 }, radius: OBSTACLE_RADIUS, pattern: 'circular', speed: 0.02, range: { x: 200, y: 0 }, direction: 1, angle: Math.PI },
       { id: 2, pos: { x: 400, y: 300 }, initialPos: { x: 400, y: 300 }, radius: OBSTACLE_RADIUS, pattern: 'circular', speed: -0.03, range: { x: 120, y: 0 }, direction: 1, angle: Math.PI / 2 },
       { id: 3, pos: { x: 400, y: 300 }, initialPos: { x: 400, y: 300 }, radius: OBSTACLE_RADIUS, pattern: 'circular', speed: -0.03, range: { x: 120, y: 0 }, direction: 1, angle: 3 * Math.PI / 2 },
    ],
    coins: [
      { id: 0, pos: { x: 100, y: 500 }, radius: COIN_RADIUS },
      { id: 1, pos: { x: 700, y: 100 }, radius: COIN_RADIUS },
    ],
  },
  { // Level 9: Crossfire
    id: 9,
    start: { x: 50, y: 550 },
    end: { x: 750, y: 50 },
    walls: [],
    obstacles: [
      ...Array.from({ length: 5 }, (_, i): Obstacle => ({
        id: i,
        pos: { x: 150 + i * 120, y: 50 },
        initialPos: { x: 150 + i * 120, y: 50 },
        radius: OBSTACLE_RADIUS,
        pattern: 'vertical',
        speed: 3 + i * 0.5,
        range: { x: 0, y: 500 },
        direction: 1,
        angle: 0,
      })),
      ...Array.from({ length: 4 }, (_, i): Obstacle => ({
        id: i + 5,
        pos: { x: 50, y: 120 + i * 100 },
        initialPos: { x: 50, y: 120 + i * 100 },
        radius: OBSTACLE_RADIUS,
        pattern: 'horizontal',
        speed: 4 + i * 0.5,
        range: { x: 700, y: 0 },
        direction: 1,
        angle: 0,
      })),
    ],
    coins: [
      { id: 0, pos: { x: 270, y: 220 }, radius: COIN_RADIUS },
      { id: 1, pos: { x: 510, y: 420 }, radius: COIN_RADIUS },
      { id: 2, pos: { x: 630, y: 120 }, radius: COIN_RADIUS },
    ],
  },
  { // Level 10: The Finale
    id: 10,
    start: { x: 50, y: 300 },
    end: { x: 750, y: 300 },
    walls: [
        {x: 250, y: 0, width: 20, height: 250},
        {x: 250, y: 350, width: 20, height: 250},
        {x: 500, y: 100, width: 20, height: 400},
    ],
    obstacles: [
        // Section 1
        ...Array.from({ length: 3 }, (_, i): Obstacle => ({
            id: i, pos: { x: 100 + i * 50, y: 50 }, initialPos: { x: 100 + i * 50, y: 50 }, radius: OBSTACLE_RADIUS, pattern: 'vertical', speed: 6, range: { x: 0, y: 500 }, direction: 1, angle: 0,
        })),
        // Section 2
        { id: 3, pos: { x: 375, y: 300 }, initialPos: { x: 375, y: 300 }, radius: OBSTACLE_RADIUS, pattern: 'circular', speed: 0.06, range: { x: 100, y: 0 }, direction: 1, angle: 0 },
        { id: 4, pos: { x: 375, y: 300 }, initialPos: { x: 375, y: 300 }, radius: OBSTACLE_RADIUS, pattern: 'circular', speed: -0.06, range: { x: 100, y: 0 }, direction: 1, angle: Math.PI / 2 },
        // Section 3
        ...Array.from({ length: 4 }, (_, i): Obstacle => ({
            id: i + 5, pos: { x: 550 + i * 40, y: 100 }, initialPos: { x: 550 + i * 40, y: 100 }, radius: OBSTACLE_RADIUS, pattern: 'vertical', speed: 5, range: { x: 0, y: 400 }, direction: i % 2 === 0 ? 1 : -1, angle: 0,
        })),
        { id: 9, pos: { x: 520, y: 300 }, initialPos: { x: 520, y: 300 }, radius: OBSTACLE_RADIUS, pattern: 'horizontal', speed: 7, range: { x: 210, y: 0 }, direction: 1, angle: 0 },
    ],
    coins: [
      { id: 0, pos: { x: 150, y: 300 }, radius: COIN_RADIUS },
      { id: 1, pos: { x: 375, y: 150 }, radius: COIN_RADIUS },
      { id: 2, pos: { x: 650, y: 300 }, radius: COIN_RADIUS },
    ],
  }
];