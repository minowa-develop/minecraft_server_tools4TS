import pino from "pino";
import { ILogger } from "./logger.js";

export function makePinoLogger(): ILogger {
  const logger = pino();
  return {
    debug: (message: string) => {
      logger.debug(message);
    },
    info: (message: string) => {
      logger.info(message);
    },
    warn: (message: string) => {
      logger.warn(message);
    },
    error: (message: string) => {
      logger.error(message);
    },
  }
}