import fs from "fs";
import YAML from "yaml";
import { ArchiveType } from "../core/type.js";
import { makePinoLogger } from "../logger/pino-logger.js";

const logger = makePinoLogger();

const DEFAULT_CONFIG_PATH = `${process.cwd()}/config.yaml`;
const DEV_CONFIG_PATH = `${process.cwd()}/dev/config-dev.yaml`;

export interface Config{
  defaultServer: string;
  serversPath: string;
  backupPath: string;
  javaPath: string | undefined;
  archiveType: ArchiveType;
  bedrockServerUrl: ServerUrl;
  javaServerUrl: string;
}

interface ServerUrl {
  win: string;
  linux: string;
}

export function readConfig(configPath: string=DEFAULT_CONFIG_PATH): Config {
  logger.info(`[read config]start configPath:${configPath}`)
  const text = fs.readFileSync(configPath, "utf8");
  return YAML.parse(text) as Config;
}

export function readDevConfig(): Config {
  if (fs.existsSync(DEV_CONFIG_PATH)) {
    logger.info(`[read dev config]read dev config`)
    return readConfig(DEV_CONFIG_PATH)
  } 
  logger.error(`[read dev config]not find dev config`)
  return readConfig(DEFAULT_CONFIG_PATH)
}
