// Optional: write diff/commit message to markdown or file

import { writeFileSync } from "fs";
import path from "path";

export function writeToFile(content: string, path: string) {
    console.log(`Writing to file: ${path} , type: ${typeof content}`);
    writeFileSync(path, content, "utf-8");
}