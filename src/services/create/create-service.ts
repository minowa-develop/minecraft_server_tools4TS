import { Config } from "../../common/config.js";
import { Server } from "../../core/server/server.js";
import { makePinoLogger } from "../../logger/pino-logger.js";
import { createServerCreater } from "./server-creater-factory.js";

const logger = makePinoLogger();

export function createService(server: Server, config: Config, servername: string, serverType?: string){
  logger.info(`[create-service]servername:${servername}, serverType:${serverType}`);
  const serverCreater = createServerCreater(server, config, serverType)
  serverCreater.create();
}