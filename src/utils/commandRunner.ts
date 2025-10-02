import { exec } from "child_process";


// Run a shell command
export function runCommand(command: string): Promise<string> {
    return new Promise((resolve, reject) => {
      exec(command, { maxBuffer: 1024 * 1024 * 20 }, (error, stdout, stderr) => {
        if (error) reject(error.message);
        else if (stderr) reject(stderr);
        else resolve(stdout);
      });
    });
  }
