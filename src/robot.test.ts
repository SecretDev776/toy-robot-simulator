import { Robot } from './robot';
import { DIRECTIONS } from './types';

describe('Robot', () => {
  let robot: Robot;

  beforeEach(() => {
    robot = new Robot();
  });

  describe('place', () => {
    it('should place robot at valid position', () => {
      expect(robot.place(0, 0, DIRECTIONS.NORTH)).toBe(true);
      expect(robot.isPlaced()).toBe(true);
      expect(robot.report()).toBe('0,0,NORTH');
    });

    it('should place robot at maximum valid position', () => {
      expect(robot.place(4, 4, DIRECTIONS.SOUTH)).toBe(true);
      expect(robot.report()).toBe('4,4,SOUTH');
    });

    it('should reject placement outside table boundaries (negative x)', () => {
      expect(robot.place(-1, 0, DIRECTIONS.NORTH)).toBe(false);
      expect(robot.isPlaced()).toBe(false);
    });

    it('should reject placement outside table boundaries (negative y)', () => {
      expect(robot.place(0, -1, DIRECTIONS.NORTH)).toBe(false);
      expect(robot.isPlaced()).toBe(false);
    });

    it('should reject placement outside table boundaries (x >= 5)', () => {
      expect(robot.place(5, 0, DIRECTIONS.NORTH)).toBe(false);
      expect(robot.isPlaced()).toBe(false);
    });

    it('should reject placement outside table boundaries (y >= 5)', () => {
      expect(robot.place(0, 5, DIRECTIONS.NORTH)).toBe(false);
      expect(robot.isPlaced()).toBe(false);
    });

    it('should allow replacing robot at new position', () => {
      robot.place(0, 0, DIRECTIONS.NORTH);
      expect(robot.place(2, 3, DIRECTIONS.EAST)).toBe(true);
      expect(robot.report()).toBe('2,3,EAST');
    });
  });

  describe('move', () => {
    it('should move robot north when facing north', () => {
      robot.place(2, 2, DIRECTIONS.NORTH);
      expect(robot.move()).toBe(true);
      expect(robot.report()).toBe('2,3,NORTH');
    });

    it('should move robot south when facing south', () => {
      robot.place(2, 2, DIRECTIONS.SOUTH);
      expect(robot.move()).toBe(true);
      expect(robot.report()).toBe('2,1,SOUTH');
    });

    it('should move robot east when facing east', () => {
      robot.place(2, 2, DIRECTIONS.EAST);
      expect(robot.move()).toBe(true);
      expect(robot.report()).toBe('3,2,EAST');
    });

    it('should move robot west when facing west', () => {
      robot.place(2, 2, DIRECTIONS.WEST);
      expect(robot.move()).toBe(true);
      expect(robot.report()).toBe('1,2,WEST');
    });

    it('should not move robot if not placed', () => {
      expect(robot.move()).toBe(false);
      expect(robot.isPlaced()).toBe(false);
    });

    it('should prevent move that would go off table (north boundary)', () => {
      robot.place(0, 4, DIRECTIONS.NORTH);
      expect(robot.move()).toBe(false);
      expect(robot.report()).toBe('0,4,NORTH');
    });

    it('should prevent move that would go off table (south boundary)', () => {
      robot.place(0, 0, DIRECTIONS.SOUTH);
      expect(robot.move()).toBe(false);
      expect(robot.report()).toBe('0,0,SOUTH');
    });

    it('should prevent move that would go off table (east boundary)', () => {
      robot.place(4, 0, DIRECTIONS.EAST);
      expect(robot.move()).toBe(false);
      expect(robot.report()).toBe('4,0,EAST');
    });

    it('should prevent move that would go off table (west boundary)', () => {
      robot.place(0, 0, DIRECTIONS.WEST);
      expect(robot.move()).toBe(false);
      expect(robot.report()).toBe('0,0,WEST');
    });
  });

  describe('left', () => {
    it('should rotate left from north to west', () => {
      robot.place(0, 0, DIRECTIONS.NORTH);
      expect(robot.left()).toBe(true);
      expect(robot.report()).toBe('0,0,WEST');
    });

    it('should rotate left from west to south', () => {
      robot.place(0, 0, DIRECTIONS.WEST);
      expect(robot.left()).toBe(true);
      expect(robot.report()).toBe('0,0,SOUTH');
    });

    it('should rotate left from south to east', () => {
      robot.place(0, 0, DIRECTIONS.SOUTH);
      expect(robot.left()).toBe(true);
      expect(robot.report()).toBe('0,0,EAST');
    });

    it('should rotate left from east to north', () => {
      robot.place(0, 0, DIRECTIONS.EAST);
      expect(robot.left()).toBe(true);
      expect(robot.report()).toBe('0,0,NORTH');
    });

    it('should not rotate if robot is not placed', () => {
      expect(robot.left()).toBe(false);
      expect(robot.isPlaced()).toBe(false);
    });

    it('should rotate multiple times correctly', () => {
      robot.place(0, 0, DIRECTIONS.NORTH);
      robot.left();
      robot.left();
      robot.left();
      robot.left();
      expect(robot.report()).toBe('0,0,NORTH');
    });
  });

  describe('right', () => {
    it('should rotate right from north to east', () => {
      robot.place(0, 0, DIRECTIONS.NORTH);
      expect(robot.right()).toBe(true);
      expect(robot.report()).toBe('0,0,EAST');
    });

    it('should rotate right from east to south', () => {
      robot.place(0, 0, DIRECTIONS.EAST);
      expect(robot.right()).toBe(true);
      expect(robot.report()).toBe('0,0,SOUTH');
    });

    it('should rotate right from south to west', () => {
      robot.place(0, 0, DIRECTIONS.SOUTH);
      expect(robot.right()).toBe(true);
      expect(robot.report()).toBe('0,0,WEST');
    });

    it('should rotate right from west to north', () => {
      robot.place(0, 0, DIRECTIONS.WEST);
      expect(robot.right()).toBe(true);
      expect(robot.report()).toBe('0,0,NORTH');
    });

    it('should not rotate if robot is not placed', () => {
      expect(robot.right()).toBe(false);
      expect(robot.isPlaced()).toBe(false);
    });

    it('should rotate multiple times correctly', () => {
      robot.place(0, 0, DIRECTIONS.NORTH);
      robot.right();
      robot.right();
      robot.right();
      robot.right();
      expect(robot.report()).toBe('0,0,NORTH');
    });
  });

  describe('report', () => {
    it('should return null if robot is not placed', () => {
      expect(robot.report()).toBeNull();
    });

    it('should return correct position and facing when placed', () => {
      robot.place(3, 2, DIRECTIONS.EAST);
      expect(robot.report()).toBe('3,2,EAST');
    });

    it('should return updated position after move', () => {
      robot.place(1, 1, DIRECTIONS.NORTH);
      robot.move();
      expect(robot.report()).toBe('1,2,NORTH');
    });

    it('should return updated facing after rotation', () => {
      robot.place(1, 1, DIRECTIONS.NORTH);
      robot.left();
      expect(robot.report()).toBe('1,1,WEST');
    });
  });

  describe('isPlaced', () => {
    it('should return false initially', () => {
      expect(robot.isPlaced()).toBe(false);
    });

    it('should return true after valid placement', () => {
      robot.place(0, 0, DIRECTIONS.NORTH);
      expect(robot.isPlaced()).toBe(true);
    });

    it('should return false after invalid placement', () => {
      robot.place(10, 10, DIRECTIONS.NORTH);
      expect(robot.isPlaced()).toBe(false);
    });
  });
});

