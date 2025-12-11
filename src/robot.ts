import { Direction, Position } from './types';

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


  move(): void {
    if (!this.position) {
      return; 
    }

    const { x, y, facing } = this.position;
    let newX = x;
    let newY = y;

    switch (facing) {
      case 'NORTH':
        newY += 1;
        break;
      case 'SOUTH':
        newY -= 1;
        break;
      case 'EAST':
        newX += 1;
        break;
      case 'WEST':
        newX -= 1;
        break;
    }


    if (this.isValidPosition(newX, newY)) {
      this.position.x = newX;
      this.position.y = newY;
    }
   
  }


  left(): void {
    if (!this.position) {
      return; 
    }

    const rotationMap: Record<Direction, Direction> = {
      'NORTH': 'WEST',
      'WEST': 'SOUTH',
      'SOUTH': 'EAST',
      'EAST': 'NORTH'
    };

    this.position.facing = rotationMap[this.position.facing];
  }


  right(): void {
    if (!this.position) {
      return; 
    }

    const rotationMap: Record<Direction, Direction> = {
      'NORTH': 'EAST',
      'EAST': 'SOUTH',
      'SOUTH': 'WEST',
      'WEST': 'NORTH'
    };

    this.position.facing = rotationMap[this.position.facing];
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

