import { readConfig, readDevConfig } from "../common/config.js";
import { makeServer } from "../core/server/server.js";
import { makePinoLogger } from "../logger/pino-logger.js";
import { archiveService } from "./archive/archive-service.js";
import { createService } from "./create/create-service.js";
import { runService } from "./run/run-service.js";

const logger = makePinoLogger();

export function service(command: string, serverNameArg:string, arg3?: string){
  logger.info(`[service]start command:${command}, serverNameArg:${serverNameArg}, arg3:${arg3}`);

  // const config = readConfig();
  const config = readDevConfig();
  logger.info(`[service]config:${JSON.stringify(config)}`);
  
  const serverName = serverNameArg || config.defaultServer;
  logger.info(`[service]serverName:${serverName}`);
  
  const server = makeServer(config, serverName)
  logger.info(`[service]server:${JSON.stringify(server)}`);
  switch(command){
    case 'start':
      logger.info(`[service]cmd: start`);
      const javaPath = arg3 ?? config.javaPath;
      runService(server, config, serverName, javaPath);
      break;
    case 'create':
      logger.info(`[service]cmd: create`);
      createService(server, config, serverName, arg3);
      break;
    case 'backup':
      logger.info(`[service]cmd: backup`);
      archiveService(server, config, serverName);
      break;
    default:
      logger.info(`[service]not cmd:${command}`);
  }
}