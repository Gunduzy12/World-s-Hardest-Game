
export interface Vector2D {
  x: number;
  y: number;
}

export interface Wall {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type ObstaclePattern = 'horizontal' | 'vertical' | 'circular';

export interface Obstacle {
  id: number;
  pos: Vector2D;
  radius: number;
  pattern: ObstaclePattern;
  speed: number;
  range: Vector2D; // For linear motion: {x: distance, y: distance}, for circular: {x: radius, y: 0}
  // Internal state for movement
  initialPos: Vector2D;
  direction: number; // For linear motion
  angle: number; // For circular motion
}

export interface Coin {
  id: number;
  pos: Vector2D;
  radius: number;
}

export interface LevelData {
  id: number;
  start: Vector2D;
  end: Vector2D;
  walls: Wall[];
  obstacles: Obstacle[];
  coins: Coin[];
}

export interface Character {
  id: number;
  name: string;
  cost: number;
  color: string;
}
