import path from "path";
import fs from "fs";
import { ExitCode } from "../../common/error-code.js";

export async function download(url: string, deployPath: string): Promise<ExitCode> {
  console.debug(`url: ${url}`)
  console.debug(`deployPath: ${deployPath}`)
  fs.mkdirSync(deployPath, {
    recursive: true,
  });

  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.error("download failed");
      return ExitCode.ERROR;
    }
  
    const filename = path.basename(
      new URL(url).pathname
    );
  
    const buffer = Buffer.from(
      await response.arrayBuffer()
    );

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