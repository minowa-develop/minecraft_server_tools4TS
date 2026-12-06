import { ExitCode } from "../../common/error-code.js";

export interface Archiver {
  archive: (path: string, output: string) => Promise<ExitCode>
}