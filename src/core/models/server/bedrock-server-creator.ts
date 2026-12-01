import fs from "node:fs";
import AdmZip from "adm-zip";
import { Server } from "./server.js";
import { ExitCode } from "../../../common/error-code.js";
import { download } from "../../utils/downloader.js";
import path from "node:path";
import { spawn } from "node:child_process";

async function makeServerCreator(serverPath: string, moduleUrl: string): Promise<ExitCode> {
  if (fs.existsSync(serverPath)) {
    console.error("server already exists");
    return ExitCode.ERROR;
  }

  fs.mkdirSync(serverPath, { recursive: true });

  const dlfile = "server.zip"
  if(await download(moduleUrl, serverPath, dlfile) === ExitCode.ERROR){
    console.log('download error')
    return ExitCode.ERROR;
  }

  const zip = new AdmZip(path.join(serverPath, dlfile));
  zip.extractAllTo(serverPath, false);

  return ExitCode.SUCCESS;
} 

function makeServerStarter(serverPath: string): Promise<ExitCode> {
  const serverProcess = spawn(
    "./bedrock_server",
    [],
    {
      cwd: serverPath,
      env: {
        ...process.env,
        LD_LIBRARY_PATH: ".",
      },
    }
  );

  serverProcess.stdout.on("data", (data) => {
    console.log(data.toString());
  });

  serverProcess.stderr.on("data", (data) => {
    console.error(data.toString());
  });

  return Promise.resolve(ExitCode.SUCCESS);
}

export function makeBedrockServer(): Server {
  return {
    start: makeServerStarter,
    create: makeServerCreator,
  }
}
