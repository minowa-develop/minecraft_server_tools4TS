import { ExitCode } from "../../../common/error-code.js";

export interface Server {
  start: Starter;
  create: (serverPath: string, moduleUrl: string) => Promise<ExitCode>;
}

export type Starter = (serverPath: string) => Promise<ExitCode>;