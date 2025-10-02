// Functions to run git commands & get diffs

import path from "path";
import { runCommand } from "../utils/commandRunner.js";
import { rl } from "../utils/commandLineReader.js";
import { writeToFile } from "../utils/fileWriter.js";

export function getChangedFiles(): string[] {
    return [];
}
export async function generateDiffReport() {
    try {
        // Verify repo
        await runCommand("git rev-parse --is-inside-work-tree");

        // Get staged files only
const filesOutput = await runCommand("git diff --name-only --cached");
const fileList = filesOutput.split("\n").filter(Boolean);

if (fileList.length === 0) {
    console.log("✅ No staged changes found.");
    return;
}
        // Start markdown content
        let mdContent = `# Git Diff Report\n\nGenerated on: ${new Date().toLocaleString()}\n\n`;
        mdContent += "## Changed Files\n";
        mdContent += fileList.map((f) => `- \`${f}\``).join("\n") + "\n\n";

        // Append diffs for each staged file
for (const file of fileList) {
    const diff = await runCommand(`git diff --cached ${file}`);
    if (!diff.trim()) continue;

    mdContent += `## ${file}\n`;
    mdContent += "```diff\n";
    mdContent += diff.trim() + "\n";
    mdContent += "```\n\n";
}

        // Write to changes.md
        const outputPath = path.join(process.cwd(), "changes.md");
        writeToFile(mdContent, outputPath)

        console.log(`✅ Diff report written to ${outputPath}`);
        rl.close();
    } catch (err) {
        console.error("❌ Not a git repo or error:", err);
        rl.close();
        return;
    }
}
