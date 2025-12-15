export const DIRECTIONS = {
  NORTH: 'NORTH',
  SOUTH: 'SOUTH',
  EAST: 'EAST',
  WEST: 'WEST'
} as const;

export type Direction = typeof DIRECTIONS[keyof typeof DIRECTIONS];

export const DIRECTION_VALUES: readonly Direction[] = [
  DIRECTIONS.NORTH,
  DIRECTIONS.SOUTH,
  DIRECTIONS.EAST,
  DIRECTIONS.WEST
] as const;

export interface Position {
  x: number;
  y: number;
  facing: Direction;
}

export type Command = 
  | { type: 'PLACE'; x: number; y: number; facing: Direction }
  | { type: 'MOVE' }
  | { type: 'LEFT' }
  | { type: 'RIGHT' }
  | { type: 'REPORT' };

export interface CommandResult {
  success: boolean;
  output?: string;
  error?: string;
}

