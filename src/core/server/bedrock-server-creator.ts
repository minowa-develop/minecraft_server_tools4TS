import fs from "node:fs";
import AdmZip from "adm-zip";
import { Server, ServerCreatable, ServerRunnable } from "./server.js";
import { ExitCode } from "../../common/error-code.js";
import { download } from "../utils/downloader.js";
import path from "node:path";
import { spawn } from "node:child_process";
import { Config } from "../../common/config.js";
import os from 'node:os';
import { makePinoLogger } from "../../logger/pino-logger.js";

const logger = makePinoLogger();

async function makeServerCreator(serverPath: string, moduleUrl: string): Promise<ExitCode> {
  logger.error(`[be-creater]start module: ${moduleUrl}`);
  if (fs.existsSync(serverPath)) {
    logger.error(`[be-creater]server already exists. ${serverPath}`);
    return ExitCode.ERROR;
  }

  fs.mkdirSync(serverPath, { recursive: true });

  const dlfile = "server.zip"
  if(await download(moduleUrl, serverPath, dlfile) === ExitCode.ERROR){
    logger.info(`[be-creater]download error`)
    return ExitCode.ERROR;
  }

  const zip = new AdmZip(path.join(serverPath, dlfile));
  zip.extractAllTo(serverPath, false);

  return ExitCode.SUCCESS;
} 

function makeServerRunner(serverPath: string): Promise<ExitCode> {
  logger.info(`[be-runner]start serverPath:${serverPath}`)
  const serverProcess = spawn(
    "./bedrock_server",
    [],
    {
      cwd: serverPath,
      env: {
        ...process.env,
        LD_LIBRARY_PATH: ".",
      },
    }
  );

  serverProcess.stdout.on("data", (data) => {
    logger.info(`[be-run]${data.toString()}`);
  });

  serverProcess.stderr.on("data", (data) => {
    logger.error(`[be-run]${data.toString()}`);
  });

  return Promise.resolve(ExitCode.SUCCESS);
}

export function makeBedrockServerCreater(server: Server, config: Config): ServerCreatable {
  return {
    ...server,
    create: () => makeServerCreator(server.serverPath, choiceModuleServer(config))
  }
}

export function makeBedrockServerRunner(server: Server, config: Config): ServerRunnable {
  return {
    ...server,
    run: () => makeServerRunner(server.serverPath)
  }
}

/**
 * 実行OSによってmoduleURLをカエル
 */
function choiceModuleServer(config: Config): string {
  const platform = os.platform();
  logger.info(`[choise os]platform: ${platform}`)

  switch (platform) {
    case 'linux':
      return config.bedrockServerUrl.linux;
    case 'win32':
      return config.bedrockServerUrl.win;
    default:
      logger.error(`[choice os] Unknown OS: ${platform}`);
      return config.bedrockServerUrl.linux;;
  }
}