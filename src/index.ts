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

import { generateCommitMessage } from "./ai/commitMessageAI.js";
import { generateDiffReport } from "./git/gitClient.js";
import { rl } from "./utils/commandLineReader.js";
import { readFromFile } from "./utils/fileReader.js";
   


rl.question("What is your name? ", (name) => {
  console.log(`Hello, ${name}! 👋`);

  rl.question("Which command do you want to run? ", async (command) => {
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
    await generateDiffReport();
    const fileContents = readFromFile("changes.md");
    await generateCommitMessage(fileContents);
    rl.close();
  });
});


