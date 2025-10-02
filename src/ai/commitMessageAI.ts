// Functions to generate commit messages using AI

import { runCommand } from "../utils/commandRunner.js";
import { parseDiff } from "../git/parseDiff.js";

export function generateCommitMessage(diff: string): string {
    return diff;
}