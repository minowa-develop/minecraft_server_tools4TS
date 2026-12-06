import { Archiver } from "./archiver.js";
import { zipDirectory } from "../utils/zip-archiver/archiver.js";

export function makeZipArchiver(): Archiver {
  return {
    archive: zipDirectory
  }
}
