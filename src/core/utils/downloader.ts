import path from "path";
import fs from "fs";
import { ExitCode } from "../../common/error-code.js";

export async function download(url: string, deployPath: string, filename?: string): Promise<ExitCode> {
  console.log(`url: ${url}`)
  console.log(`deployPath: ${deployPath}`)
  console.log(`filename: ${filename}`)
  fs.mkdirSync(deployPath, {
    recursive: true,
  });

  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.error("download failed");
      return ExitCode.ERROR;
    }

    if(filename == undefined){
      filename = path.basename(
        new URL(url).pathname
      );
    } 
  
    const buffer = Buffer.from(
      await response.arrayBuffer()
    );

    console.log(`write: ${filename}`)
    console.log(`write full: ${path.join(deployPath, filename)}`)
    fs.writeFileSync(
      path.join(deployPath, filename),
      buffer
    );
  } catch (error) {
    console.error(error);
    return ExitCode.ERROR;
  }
  return ExitCode.SUCCESS;
}