import { Direction, Position, DIRECTIONS } from './types';

const LEFT_ROTATION_MAP: Record<Direction, Direction> = {
  [DIRECTIONS.NORTH]: DIRECTIONS.WEST,
  [DIRECTIONS.WEST]: DIRECTIONS.SOUTH,
  [DIRECTIONS.SOUTH]: DIRECTIONS.EAST,
  [DIRECTIONS.EAST]: DIRECTIONS.NORTH
};

const RIGHT_ROTATION_MAP: Record<Direction, Direction> = {
  [DIRECTIONS.NORTH]: DIRECTIONS.EAST,
  [DIRECTIONS.EAST]: DIRECTIONS.SOUTH,
  [DIRECTIONS.SOUTH]: DIRECTIONS.WEST,
  [DIRECTIONS.WEST]: DIRECTIONS.NORTH
};

export class Robot {
  private position: Position | null = null;
  private readonly tableSize = 5;

  place(x: number, y: number, facing: Direction): boolean {
    if (this.isValidPosition(x, y)) {
      this.position = { x, y, facing };
      return true;
    }
    return false;
  }

  move(): boolean {
    if (!this.position) {
      return false;
    }

    const { x, y, facing } = this.position;
    let newX = x;
    let newY = y;

    switch (facing) {
      case DIRECTIONS.NORTH:
        newY += 1;
        break;
      case DIRECTIONS.SOUTH:
        newY -= 1;
        break;
      case DIRECTIONS.EAST:
        newX += 1;
        break;
      case DIRECTIONS.WEST:
        newX -= 1;
        break;
    }

    if (this.isValidPosition(newX, newY)) {
      this.position.x = newX;
      this.position.y = newY;
      return true;
    }
    return false;
  }

  left(): boolean {
    if (!this.position) {
      return false;
    }
    this.position.facing = LEFT_ROTATION_MAP[this.position.facing];
    return true;
  }

  right(): boolean {
    if (!this.position) {
      return false;
    }
    this.position.facing = RIGHT_ROTATION_MAP[this.position.facing];
    return true;
  }

  report(): string | null {
    if (!this.position) {
      return null;
    }
    return `${this.position.x},${this.position.y},${this.position.facing}`;
  }

  isPlaced(): boolean {
    return this.position !== null;
  }

  private isValidPosition(x: number, y: number): boolean {
    return x >= 0 && x < this.tableSize && y >= 0 && y < this.tableSize;
  }
}

