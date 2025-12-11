# Toy Robot Simulator

A TypeScript implementation of a toy robot simulator that moves on a 5x5 tabletop.

## Description

The simulator controls a robot on a square tabletop of dimensions 5 units x 5 units. The robot can be placed, moved, rotated, and its position can be reported. The robot must not fall off the table - any movement that would cause it to fall is ignored.

## Commands

- **PLACE X,Y,F** - Places the robot on the table at coordinates (X, Y), facing direction F (NORTH, SOUTH, EAST, or WEST)
  - The origin (0,0) represents the south-west corner of the table
  - The first valid command must be a PLACE command
  - Any commands before a valid PLACE are ignored

- **MOVE** - Moves the robot one unit forward in the direction it is currently facing

- **LEFT** - Rotates the robot 90° to the left without changing its position

- **RIGHT** - Rotates the robot 90° to the right without changing its position

- **REPORT** - Outputs the current X, Y, and F (facing direction) of the robot in the format: `X,Y,F`

## Installation

1. Install dependencies:
```bash
npm install
```

2. Build the project:
```bash
npm run build
```

## Usage

### Running from a file

```bash
npm start examples/example-a.txt
```

Or after building:
```bash
node dist/index.js examples/example-a.txt
```

### Interactive mode (stdin)

```bash
npm run dev
```

Or after building:
```bash
node dist/index.js
```

Then enter commands interactively. Type `exit` or `quit` to exit.

## Example Outputs

### Example A
**Input:**
```
PLACE 0,0,NORTH
MOVE
REPORT
```

**Output:**
```
0,1,NORTH
```

### Example B
**Input:**
```
PLACE 0,0,NORTH
LEFT
REPORT
```

**Output:**
```
0,0,WEST
```

### Example C
**Input:**
```
PLACE 1,2,EAST
MOVE
MOVE
LEFT
MOVE
REPORT
```

**Output:**
```
3,3,NORTH
```

## Test Files

The `examples/` directory contains several test files:
- `example-a.txt` - Basic movement test
- `example-b.txt` - Rotation test
- `example-c.txt` - Complex movement and rotation test
- `test-edge-cases.txt` - Edge cases including boundary conditions

Run them with:
```bash
npm start examples/example-a.txt
npm start examples/example-b.txt
npm start examples/example-c.txt
npm start examples/test-edge-cases.txt
```

## Constraints

- The robot must not fall off the table (coordinates 0-4 for both X and Y)
- Any move that would result in the robot falling is ignored
- A robot not yet placed on the table ignores all commands except PLACE
- Commands are case-insensitive

## Project Structure

```
src/
  types.ts      - Type definitions
  robot.ts      - Robot class with state and movement logic
  simulator.ts  - Command parsing and execution
  index.ts      - Main entry point
examples/       - Test data files
dist/           - Compiled JavaScript (generated)
```

## Development

To run in development mode with TypeScript directly:
```bash
npm run dev
```

To build the project:
```bash
npm run build
```

