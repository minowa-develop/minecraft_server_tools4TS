import { ZipArchive } from "archiver";
import * as fs from "node:fs";
import { ExitCode } from "../../../common/error-code.js";

export async function zipDirectory(sourceDir: string, outputZip: string): Promise<ExitCode> {
  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(outputZip);

    const archive = new ZipArchive({
      zlib: { level: 9 },
    });

    output.on("close", () => {
      console.log(`圧縮完了: ${archive.pointer()} bytes`);
      resolve(ExitCode.ERROR);
    });

    archive.on("error", (err) => {
      reject(err);
    });

    output.on("error", reject);

    archive.pipe(output);
    archive.directory(sourceDir, false);
    archive.finalize();

    resolve(ExitCode.SUCCESS);
  });
}