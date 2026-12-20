import fs from "fs";
import YAML from "yaml";
import { ArchiveType } from "../core/type.js";

const DEFAULT_CONFIG_PATH = `${process.cwd()}/config.yaml`;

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
  const text = fs.readFileSync(configPath, "utf8");
  return YAML.parse(text) as Config;
}