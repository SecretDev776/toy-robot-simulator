import { Simulator } from './simulator';
import { DIRECTIONS } from './types';

describe('Simulator', () => {
  let simulator: Simulator;

  beforeEach(() => {
    simulator = new Simulator();
  });

  describe('executeCommand', () => {
    describe('PLACE command', () => {
      it('should successfully place robot with valid command', () => {
        const result = simulator.executeCommand('PLACE 0,0,NORTH');
        expect(result.success).toBe(true);
        expect(result.error).toBeUndefined();
      });

      it('should reject invalid position', () => {
        const result = simulator.executeCommand('PLACE 5,5,NORTH');
        expect(result.success).toBe(false);
        expect(result.error).toContain('Invalid position');
      });

      it('should reject negative coordinates', () => {
        const result = simulator.executeCommand('PLACE -1,0,NORTH');
        expect(result.success).toBe(false);
        expect(result.error).toContain('Invalid position');
      });

      it('should accept all valid directions', () => {
        const directions = [DIRECTIONS.NORTH, DIRECTIONS.SOUTH, DIRECTIONS.EAST, DIRECTIONS.WEST];
        directions.forEach(direction => {
          const result = simulator.executeCommand(`PLACE 0,0,${direction}`);
          expect(result.success).toBe(true);
        });
      });

      it('should reject invalid command format', () => {
        const result = simulator.executeCommand('PLACE 0,0');
        expect(result.success).toBe(false);
        expect(result.error).toContain('Invalid command');
      });

      it('should handle case-insensitive commands', () => {
        const result = simulator.executeCommand('place 0,0,north');
        expect(result.success).toBe(true);
      });
    });

    describe('MOVE command', () => {
      it('should successfully move robot when placed', () => {
        simulator.executeCommand('PLACE 0,0,NORTH');
        const result = simulator.executeCommand('MOVE');
        expect(result.success).toBe(true);
      });

      it('should reject move when robot not placed', () => {
        const result = simulator.executeCommand('MOVE');
        expect(result.success).toBe(false);
        expect(result.error).toContain('Robot must be placed');
      });

      it('should prevent move that would go off table', () => {
        simulator.executeCommand('PLACE 0,4,NORTH');
        const result = simulator.executeCommand('MOVE');
        expect(result.success).toBe(false);
        expect(result.error).toContain('outside table boundaries');
      });

      it('should handle case-insensitive commands', () => {
        simulator.executeCommand('PLACE 0,0,NORTH');
        const result = simulator.executeCommand('move');
        expect(result.success).toBe(true);
      });
    });

    describe('LEFT command', () => {
      it('should successfully rotate left when placed', () => {
        simulator.executeCommand('PLACE 0,0,NORTH');
        const result = simulator.executeCommand('LEFT');
        expect(result.success).toBe(true);
      });

      it('should reject left when robot not placed', () => {
        const result = simulator.executeCommand('LEFT');
        expect(result.success).toBe(false);
        expect(result.error).toContain('Robot must be placed');
      });

      it('should handle case-insensitive commands', () => {
        simulator.executeCommand('PLACE 0,0,NORTH');
        const result = simulator.executeCommand('left');
        expect(result.success).toBe(true);
      });
    });

    describe('RIGHT command', () => {
      it('should successfully rotate right when placed', () => {
        simulator.executeCommand('PLACE 0,0,NORTH');
        const result = simulator.executeCommand('RIGHT');
        expect(result.success).toBe(true);
      });

      it('should reject right when robot not placed', () => {
        const result = simulator.executeCommand('RIGHT');
        expect(result.success).toBe(false);
        expect(result.error).toContain('Robot must be placed');
      });

      it('should handle case-insensitive commands', () => {
        simulator.executeCommand('PLACE 0,0,NORTH');
        const result = simulator.executeCommand('right');
        expect(result.success).toBe(true);
      });
    });

    describe('REPORT command', () => {
      it('should return position when robot is placed', () => {
        simulator.executeCommand('PLACE 2,3,EAST');
        const result = simulator.executeCommand('REPORT');
        expect(result.success).toBe(true);
        expect(result.output).toBe('2,3,EAST');
      });

      it('should reject report when robot not placed', () => {
        const result = simulator.executeCommand('REPORT');
        expect(result.success).toBe(false);
        expect(result.error).toContain('Robot must be placed');
      });

      it('should handle case-insensitive commands', () => {
        simulator.executeCommand('PLACE 1,1,SOUTH');
        const result = simulator.executeCommand('report');
        expect(result.success).toBe(true);
        expect(result.output).toBe('1,1,SOUTH');
      });
    });

    describe('Invalid commands', () => {
      it('should reject unknown commands', () => {
        const result = simulator.executeCommand('JUMP');
        expect(result.success).toBe(false);
        expect(result.error).toContain('Invalid command');
      });

      it('should reject empty command', () => {
        const result = simulator.executeCommand('');
        expect(result.success).toBe(false);
        expect(result.error).toContain('Invalid command');
      });

      it('should reject malformed PLACE command', () => {
        const result = simulator.executeCommand('PLACE X,Y,NORTH');
        expect(result.success).toBe(false);
        expect(result.error).toContain('Invalid command');
      });
    });
  });

  describe('processCommands', () => {
    it('should process multiple commands and return outputs', () => {
      const commands = [
        'PLACE 0,0,NORTH',
        'MOVE',
        'REPORT'
      ];
      const outputs = simulator.processCommands(commands);
      expect(outputs).toEqual(['0,1,NORTH']);
    });

    it('should ignore commands before first valid PLACE', () => {
      const commands = [
        'MOVE',
        'LEFT',
        'PLACE 1,1,EAST',
        'MOVE',
        'REPORT'
      ];
      const outputs = simulator.processCommands(commands);
      expect(outputs).toEqual(['2,1,EAST']);
    });

    it('should ignore invalid commands', () => {
      const commands = [
        'PLACE 0,0,NORTH',
        'INVALID',
        'MOVE',
        'REPORT'
      ];
      const outputs = simulator.processCommands(commands);
      expect(outputs).toEqual(['0,1,NORTH']);
    });

    it('should handle complex sequence of commands', () => {
      const commands = [
        'PLACE 1,2,EAST',
        'MOVE',
        'MOVE',
        'LEFT',
        'MOVE',
        'REPORT'
      ];
      const outputs = simulator.processCommands(commands);
      expect(outputs).toEqual(['3,3,NORTH']);
    });

    it('should handle multiple REPORT commands', () => {
      const commands = [
        'PLACE 0,0,NORTH',
        'REPORT',
        'MOVE',
        'REPORT'
      ];
      const outputs = simulator.processCommands(commands);
      expect(outputs).toEqual(['0,0,NORTH', '0,1,NORTH']);
    });

    it('should skip invalid PLACE commands', () => {
      const commands = [
        'PLACE 10,10,NORTH',
        'PLACE 0,0,NORTH',
        'REPORT'
      ];
      const outputs = simulator.processCommands(commands);
      expect(outputs).toEqual(['0,0,NORTH']);
    });

    it('should handle edge case movements', () => {
      const commands = [
        'PLACE 4,4,EAST',
        'MOVE',
        'REPORT'
      ];
      const outputs = simulator.processCommands(commands);
      expect(outputs).toEqual(['4,4,EAST']);
    });
  });

  describe('Integration tests', () => {
    it('should handle example scenario A', () => {
      const commands = [
        'PLACE 0,0,NORTH',
        'MOVE',
        'REPORT'
      ];
      const outputs = simulator.processCommands(commands);
      expect(outputs).toEqual(['0,1,NORTH']);
    });

    it('should handle example scenario B', () => {
      const commands = [
        'PLACE 0,0,NORTH',
        'LEFT',
        'REPORT'
      ];
      const outputs = simulator.processCommands(commands);
      expect(outputs).toEqual(['0,0,WEST']);
    });

    it('should handle example scenario C', () => {
      const commands = [
        'PLACE 1,2,EAST',
        'MOVE',
        'MOVE',
        'LEFT',
        'MOVE',
        'REPORT'
      ];
      const outputs = simulator.processCommands(commands);
      expect(outputs).toEqual(['3,3,NORTH']);
    });
  });
});

