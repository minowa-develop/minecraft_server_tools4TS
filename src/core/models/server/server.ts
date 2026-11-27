import { ExitCode } from "../../../common/error-code.js";

export interface Server {
  start: (serverPath: string) => ExitCode;
  create: (serverPath: string, moduleUrl: string) => ExitCode;
}