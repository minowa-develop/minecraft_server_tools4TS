import { ExitCode } from "../../../common/error-code.js";

export interface Server {
  start: (serverPath: string) => Promise<ExitCode>;
  create: (serverPath: string, moduleUrl: string) => Promise<ExitCode>;
}