import { readFileSync } from "fs";

export function readFromFile(filePath: string): string {
    const fileContent = readFileSync(filePath, "utf-8");
    return fileContent;
}