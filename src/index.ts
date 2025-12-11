import * as fs from 'fs';
import * as readline from 'readline';
import { Simulator } from './simulator';


async function main() {
  const args = process.argv.slice(2);
  const simulator = new Simulator();

  if (args.length > 0) {
    // Read from file
    const filePath = args[0];
    try {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const commands = fileContent
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);

      const outputs = simulator.processCommands(commands);
      outputs.forEach(output => console.log(output));
    } catch (error) {
      console.error(`Error reading file: ${error}`);
      process.exit(1);
    }
  } else {
    
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: '> '
    });

    console.log('Toy Robot Simulator');
    console.log('Enter commands (PLACE X,Y,F, MOVE, LEFT, RIGHT, REPORT)');
    console.log('Type "exit" to quit\n');

    rl.prompt();

    rl.on('line', (line: string) => {
      const trimmed = line.trim().toLowerCase();
      
      if (trimmed === 'exit' || trimmed === 'quit') {
        rl.close();
        return;
      }

      if (trimmed.length === 0) {
        rl.prompt();
        return;
      }

      const command = simulator.parseCommand(line);
      if (command) {
        const output = simulator.executeCommand(command);
        if (output !== null) {
          console.log(output);
        }
      } else {
        console.log('Invalid command. Valid commands: PLACE X,Y,F, MOVE, LEFT, RIGHT, REPORT');
      }

      rl.prompt();
    });

    rl.on('close', () => {
      console.log('\nGoodbye!');
      process.exit(0);
    });
  }
}

main().catch(error => {
  console.error('Error:', error);
  process.exit(1);
});

