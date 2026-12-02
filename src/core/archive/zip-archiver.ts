import fs from "node:fs";
import * as archiver from "archiver";
import { Archiver } from "./archiver.js";


export function makeZipArchiver(): Archiver {
  return {
    archive: (path: string, output: string) =>{
      return 1;
    }
  }
}


export async function zipDirectory(sourceDir: string, zipFilePath: string,): Promise<void> {
    return new Promise((resolve, reject) => {
        const output = fs.createWriteStream(zipFilePath);

        const archive = archiver("zip", {
            zlib: { level: 9 }, // 圧縮率
        });

        output.on("close", () => {
            console.log(`created: ${zipFilePath}`);
            resolve();
        });

        archive.on("error", (err: any) => {
            reject(err);
        });

        archive.pipe(output);

        // sourceDir配下を全部追加
        archive.directory(sourceDir, false);

        archive.finalize();
    });
}