import { Config } from "../../common/config.js";
import { makeBedrockServerRunner } from "../../core/server/bedrock-server-creator.js";
import { makeJavaServerRunner } from "../../core/server/java-server-creator.js";
import { Server, ServerRunnable } from "../../core/server/server.js";
import { makePinoLogger } from "../../logger/pino-logger.js";

const logger = makePinoLogger();

export function createServerRunner(server: Server, config: Config, type: string, javapath?: string): ServerRunnable{
  switch(type){
    case 'java':
      logger.info(`[create server]java server create`)
      return makeJavaServerRunner(server, javapath);
    case 'be':
      logger.info(`[create server]bedrock server create`)
      return makeBedrockServerRunner(server, config);
    default:
      logger.warn(`[create server]bedrock server create. illegal server type:${type}.`);
      return makeBedrockServerRunner(server, config);
  }
}