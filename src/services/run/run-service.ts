import fs from 'node:fs';
import { Config } from "../../common/config.js";
import { Server } from "../../core/server/server.js";
import { ServerType } from "../../core/server/types.js";
import { makePinoLogger } from "../../logger/pino-logger.js";
import { createServerRunner } from "./server-runner-factory.js";

const logger = makePinoLogger();

export function runService(server: Server, config: Config, servername: string, javaPath?: string){
  logger.info(`[run-service]servername:${servername}`);
  const serverCreater = createServerRunner(server, config, choiceServerType(server.serverPath), javaPath)
  serverCreater.run();
}

function choiceServerType(serverPath: string): ServerType {
  const findTarget = `${serverPath}/server.jar`;
  logger.info(`[choice server type]findTarget: ${findTarget}`);
  if (fs.existsSync(findTarget)) {
    logger.info(`[choice server type]findfile`);
    return 'java'
  } else {
    logger.info(`[choice server type]not find`);
    return 'be'
  }
}