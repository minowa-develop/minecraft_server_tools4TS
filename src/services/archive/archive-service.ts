import { Config } from "../../common/config.js";
import { makeSevenZipArchiver } from "../../core/archive/7zip-archiver.js";
import { makeServerArchver, Server } from "../../core/server/server.js";
import { makePinoLogger } from "../../logger/pino-logger.js";

const logger = makePinoLogger();

export function archiveService(server: Server, config: Config, servername: string){
  logger.info(`[archive-service]servername:${servername}`);
  const serverCreater = makeServerArchver(server, config, makeSevenZipArchiver())
  serverCreater.archive();
}