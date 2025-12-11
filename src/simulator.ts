import { Robot } from './robot';
import { Command, Direction } from './types';

export class Simulator {
  private robot: Robot;

  constructor() {
    this.robot = new Robot();
  }


  executeCommand(command: Command): string | null {
    switch (command.type) {
      case 'PLACE':
        this.robot.place(command.x, command.y, command.facing);
        return null;

      case 'MOVE':
        if (this.robot.isPlaced()) {
          this.robot.move();
        }
        return null;

      case 'LEFT':
        if (this.robot.isPlaced()) {
          this.robot.left();
        }
        return null;

      case 'RIGHT':
        if (this.robot.isPlaced()) {
          this.robot.right();
        }
        return null;

      case 'REPORT':
        return this.robot.report();

      default:
        return null;
    }
  }


  parseCommand(commandStr: string): Command | null {
    const trimmed = commandStr.trim().toUpperCase();

    if (trimmed === 'MOVE') {
      return { type: 'MOVE' };
    }

    if (trimmed === 'LEFT') {
      return { type: 'LEFT' };
    }

    if (trimmed === 'RIGHT') {
      return { type: 'RIGHT' };
    }

    if (trimmed === 'REPORT') {
      return { type: 'REPORT' };
    }


    const placeMatch = trimmed.match(/^PLACE\s+(\d+),(\d+),(NORTH|SOUTH|EAST|WEST)$/);
    if (placeMatch) {
      const x = parseInt(placeMatch[1], 10);
      const y = parseInt(placeMatch[2], 10);
      const facing = placeMatch[3] as Direction;
      return { type: 'PLACE', x, y, facing };
    }

    return null; 
  }


  processCommands(commands: string[]): string[] {
    const outputs: string[] = [];
    let hasValidPlace = false;

    for (const commandStr of commands) {
      const command = this.parseCommand(commandStr);
      
      if (!command) {
        continue; 
      }

      if (!hasValidPlace) {
        if (command.type === 'PLACE') {
          this.executeCommand(command);
          if (this.robot.isPlaced()) {
            hasValidPlace = true;
          }
        }
        continue;
      }

      const output = this.executeCommand(command);
      if (output !== null) {
        outputs.push(output);
      }
    }

    return outputs;
  }
}

