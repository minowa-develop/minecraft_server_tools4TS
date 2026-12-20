import { Config } from "../../common/config.js";
import { makeBedrockServerCreater } from "../../core/server/bedrock-server-creator.js";
import { makeJavaServerCreater } from "../../core/server/java-server-creator.js";
import { Server, ServerCreatable } from "../../core/server/server.js";
import { makePinoLogger } from "../../logger/pino-logger.js";

const logger = makePinoLogger();

export function createServerCreater(server: Server, config: Config, type: string|undefined): ServerCreatable{
  switch(type){
    case 'java':
      logger.info(`[create server]java server create`)
      return makeJavaServerCreater(server, config);
    case 'be':
      logger.info(`[create server]bedrock server create`)
      return makeBedrockServerCreater(server, config);
    default:
      logger.warn(`[create server]bedrock server create. illegal server type:${type}.`);
      return makeBedrockServerCreater(server, config);
  }
}