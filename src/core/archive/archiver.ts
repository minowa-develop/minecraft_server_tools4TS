import { ExitCode } from "../../common/error-code.js";

export interface Archiver {
  extension: string
  archive: (path: string, output: string) => Promise<ExitCode>
}