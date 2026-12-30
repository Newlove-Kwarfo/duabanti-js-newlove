import { readFile, writeFile, appendFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { summary } from "./week10-summary.js";
import chalk from "chalk";

const here = path.dirname(fileURLToPath(import.meta.url));
const inputPath = path.join(here, "data.json");
const reportPath = path.join(here, "report.txt");
const logPath = path.join(here, "log.txt");

async function loadFile(filePath) {
  try {
    const data = await readFile(filePath, "utf8");
    return JSON.parse(data);
  } catch (error) {
    if (error === "ENOENT") {
      return [];
    }
    throw error;
  }
}

const data = await loadFile(inputPath);
const report = summary(data);

await writeFile(reportPath, report, "utf8");

const timestamp = new Date().toISOString();
const log = `${timestamp} - ${data.length} records written \n`;
await appendFile(logPath, log, "utf8");

console.log(chalk.green(`Written to 'report.txt' successfully`));
