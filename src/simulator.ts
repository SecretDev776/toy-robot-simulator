import { Robot } from './robot';
import { Direction, CommandResult, DIRECTIONS, DIRECTION_VALUES } from './types';

export class Simulator {
  private robot: Robot;

  constructor() {
    this.robot = new Robot();
  }

  executeCommand(commandStr: string): CommandResult {
    const trimmed = commandStr.trim().toUpperCase();

    if (trimmed === 'MOVE') {
      if (!this.robot.isPlaced()) {
        return { success: false, error: 'Robot must be placed before MOVE command' };
      }
      const moved = this.robot.move();
      if (!moved) {
        return { success: false, error: 'Move would place robot outside table boundaries' };
      }
      return { success: true };
    }

    if (trimmed === 'LEFT') {
      if (!this.robot.isPlaced()) {
        return { success: false, error: 'Robot must be placed before LEFT command' };
      }
      this.robot.left();
      return { success: true };
    }

    if (trimmed === 'RIGHT') {
      if (!this.robot.isPlaced()) {
        return { success: false, error: 'Robot must be placed before RIGHT command' };
      }
      this.robot.right();
      return { success: true };
    }

    if (trimmed === 'REPORT') {
      const report = this.robot.report();
      if (report === null) {
        return { success: false, error: 'Robot must be placed before REPORT command' };
      }
      return { success: true, output: report };
    }

    const placeMatch = trimmed.match(/^PLACE\s+(-?\d+),(-?\d+),(NORTH|SOUTH|EAST|WEST)$/);
    if (placeMatch) {
      const x = parseInt(placeMatch[1], 10);
      const y = parseInt(placeMatch[2], 10);
      const facing = placeMatch[3] as Direction;
      
      if (!DIRECTION_VALUES.includes(facing)) {
        return { 
          success: false, 
          error: `Invalid direction. Must be one of: ${DIRECTION_VALUES.join(', ')}` 
        };
      }

      const placed = this.robot.place(x, y, facing);
      if (!placed) {
        return { 
          success: false, 
          error: `Invalid position (${x},${y}). Position must be within 0-4 for both x and y` 
        };
      }
      return { success: true };
    }

    return { 
      success: false, 
      error: `Invalid command. Valid commands: PLACE X,Y,F (where F is ${DIRECTION_VALUES.join('|')}), MOVE, LEFT, RIGHT, REPORT` 
    };
  }

  processCommands(commands: string[]): string[] {
    const outputs: string[] = [];
    let hasValidPlace = false;

    for (const commandStr of commands) {
      const result = this.executeCommand(commandStr);
      
      if (!result.success) {
        continue;
      }

      if (!hasValidPlace) {
        if (commandStr.trim().toUpperCase().startsWith('PLACE') && this.robot.isPlaced()) {
          hasValidPlace = true;
        }
        continue;
      }

      if (result.output) {
        outputs.push(result.output);
      }
    }

    return outputs;
  }
}
