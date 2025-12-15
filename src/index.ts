import * as fs from 'fs';
import { createInterface } from 'readline';
import { Simulator } from './simulator';

function readCommandsFromFile(filePath: string): string[] {
  const fileContent = fs.readFileSync(filePath, 'utf-8');
  return fileContent
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0);
}

function processFileInput(filePath: string, simulator: Simulator): void {
  try {
    const commands = readCommandsFromFile(filePath);
    const outputs = simulator.processCommands(commands);
    outputs.forEach(output => console.log(output));
  } catch (error) {
    console.error(`Error reading file: ${error}`);
    process.exit(1);
  }
}

function handleInteractiveCommand(line: string, simulator: Simulator): boolean {
  const trimmed = line.trim().toLowerCase();
  
  if (trimmed === 'exit' || trimmed === 'quit') {
    return false;
  }

  if (trimmed.length === 0) {
    return true;
  }

  const result = simulator.executeCommand(line);
  if (result.success) {
    if (result.output) {
      console.log(result.output);
    }
  } else {
    console.log(`Error: ${result.error}`);
  }

  return true;
}

function startInteractiveMode(simulator: Simulator): void {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: '> '
  });

  console.log('Toy Robot Simulator');
  console.log('Enter commands (PLACE X,Y,F, MOVE, LEFT, RIGHT, REPORT)');
  console.log('Type "exit" to quit\n');

  rl.prompt();

  rl.on('line', (line: string) => {
    const shouldContinue = handleInteractiveCommand(line, simulator);
    if (!shouldContinue) {
      rl.close();
      return;
    }
    rl.prompt();
  });

  rl.on('close', () => {
    console.log('\nGoodbye!');
    process.exit(0);
  });
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const simulator = new Simulator();

  if (args.length > 0) {
    processFileInput(args[0], simulator);
  } else {
    startInteractiveMode(simulator);
  }
}

main().catch(error => {
  console.error('Error:', error);
  process.exit(1);
});

