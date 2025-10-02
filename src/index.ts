// import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
// import { z } from "zod";


// const NWS_API_BASE = "https://api.weather.gov";
// const USER_AGENT = "weather-app/1.0";

// // Create server instance
// const server = new McpServer({
//     name: "commit_msg_mcp",
//     version: "1.0.0",
//     capabilities: {
//         resources: {},
//         tools: {},
//     },
// });

import { exec } from "child_process";
import readline from "readline";
import { writeFileSync } from "fs";
import path from "path";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("What is your name? ", (name) => {
  console.log(`Hello, ${name}! 👋`);

  rl.question("Which command do you want to run? ", (command) => {
//     console.log(`Executing command: ${command}! 🎉`);
//     // Run any command
// exec(command, (error: any, stdout: any, stderr: any) => {
//     if (error) {
//       console.error(`Error: ${error.message}`);
//       return;
//     }
//     if (stderr) {
//       console.error(`Stderr: ${stderr}`);
//       return;
//     }
//     console.log(`Output:\n${stdout}`);
//   });
    generateDiffReport();
    // rl.close();
  });
});



// Run a shell command
function runCommand(command: string): Promise<string> {
    return new Promise((resolve, reject) => {
      exec(command, { maxBuffer: 1024 * 1024 * 20 }, (error, stdout, stderr) => {
        if (error) reject(error.message);
        else if (stderr) reject(stderr);
        else resolve(stdout);
      });
    });
  }
  
  async function generateDiffReport() {
    try {
      // Get changed files
      const filesOutput = await runCommand("git diff --name-only");
      const fileList = filesOutput.split("\n").filter(Boolean);
  
      if (fileList.length === 0) {
        console.log("✅ No changes found.");
        return;
      }
  
      // Start markdown content
      let mdContent = `# Git Diff Report\n\nGenerated on: ${new Date().toLocaleString()}\n\n`;
      mdContent += "## Changed Files\n";
      mdContent += fileList.map((f) => `- \`${f}\``).join("\n") + "\n\n";
  
      // Append diffs for each file
      for (const file of fileList) {
        const diff = await runCommand(`git diff ${file}`);
        if (!diff.trim()) continue;
  
        mdContent += `## ${file}\n`;
        mdContent += "```diff\n";
        mdContent += diff.trim() + "\n";
        mdContent += "```\n\n";
      }
  
      // Write to changes.md
      const outputPath = path.join(process.cwd(), "changes.md");
      writeFileSync(outputPath, mdContent, "utf-8");
  
      console.log(`✅ Diff report written to ${outputPath}`);
    } catch (err) {
      console.error("❌ Error:", err);
    }
  }
  
