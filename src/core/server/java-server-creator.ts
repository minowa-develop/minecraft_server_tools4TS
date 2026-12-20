import fs from "node:fs";
import path from "node:path";
import { Server, ServerCreatable, ServerRunnable } from "./server.js";
import { ExitCode } from "../../common/error-code.js";
import { download } from "../utils/downloader.js";
import { spawn } from "node:child_process";
import { Config } from "../../common/config.js";
import { makePinoLogger } from "../../logger/pino-logger.js";

const logger = makePinoLogger();

function makeServerCreator(serverPath: string, moduleUrl: string): Promise<ExitCode> {
  logger.info(`[java-create]start`);
  if (fs.existsSync(serverPath)) {
    logger.error("[java-create]server already exists");
    return Promise.resolve(ExitCode.ERROR);
  }
  
  fs.mkdirSync(serverPath, { recursive: true });
  
  logger.info(`[java-create]start download`);
  download(moduleUrl, serverPath);
  logger.info(`[java-create]end download`);
  
  fs.writeFileSync(
    path.join(serverPath, "eula.txt"),
    "eula=true\n"
  );
  return Promise.resolve(ExitCode.SUCCESS);
} 

async function makeServerRunner(
  serverPath: string,
  javaPath?: string
): Promise<ExitCode> {

  logger.info(`[java-runner]start serverPath:${serverPath}, javapath:${javaPath}`);

  const java = javaPath ?? "java";

  return new Promise((resolve) => {
    const serverProcess = spawn(
      java,
      [
        "-Xmx1024M",
        "-Xms1024M",
        "-jar",
        "server.jar",
        "nogui",
      ],
      {
        cwd: serverPath,
      }
    );

    serverProcess.stdout.on("data", (data) => {
      logger.info(data.toString());
    });

    serverProcess.stderr.on("data", (data) => {
      logger.error('[java]error');
      logger.error(data.toString());
    });

    // 起動エラー
    serverProcess.on("error", (err) => {
      logger.error(`[java-runner]spawn error: ${err.message}`);
      resolve(ExitCode.ERROR);
    });

    // プロセス終了
    serverProcess.on("close", (code) => {
      logger.info(`[java-runner]exit code:${code}`);

      resolve(
        code === 0 ? ExitCode.SUCCESS : ExitCode.ERROR
      );
    });
  });
}

export function makeJavaServerCreater(server: Server, config: Config): ServerCreatable {
  return {
    ...server,
    create: () => makeServerCreator(server.serverPath, config.javaServerUrl)
  }
}

export function makeJavaServerRunner(server: Server, javapath?: string): ServerRunnable {
  return {
    ...server,
    run: () => makeServerRunner(server.serverPath, javapath)
  }
}

