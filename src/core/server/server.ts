import { Config } from "../../common/config.js";
import { ExitCode } from "../../common/error-code.js";
import { Archiver } from "../archive/archiver.js";
import { getTimestamp } from "../utils/timestamp-getter.js";
import { ServerType } from "./types.js";

export interface Server {
  name: string,
  serverPath: string,
}

export interface ServerCreatable extends Server{
  create: () => Promise<ExitCode>;
}

export interface ServerArchivable extends Server{
  backupPath: string,
  archive: () => Promise<ExitCode>;
}

export interface ServerRunnable extends Server{
  javaPath?: string,
  run: () => Promise<ExitCode>;
}

export function makeServer(config: Config, servername:string): Server {
  return {
    name: servername,
    serverPath: `${config.serversPath}/${servername}`
  }
}
export function makeServerArchver(server: Server, config: Config, archiver: Archiver): ServerArchivable  {
  return {
    ...server,
    backupPath: `${config.backupPath}/${server.name}`,
    archive: () => archiver.archive(`${config.backupPath}/${server.name}`, `${config.serversPath}/${server.name}-${getTimestamp()}.${archiver.extension}`),
  }
}
