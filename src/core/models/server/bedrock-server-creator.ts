import fs from "node:fs";
import AdmZip from "adm-zip";
import { Server } from "./server.js";
import { ExitCode } from "../../../common/error-code.js";
import { download } from "../../utils/downloader.js";
import path from "node:path";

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
  // if [ -e $path  ]
  // mkdir "$path"
  // curl "$JAVA_SERVER_URL" -OL
  // echo "eula=true" > eula.txt
  return Promise.resolve(1);
} 

export function makeBedrockServer(): Server {
  return {
    start: makeServerStarter,
    create: makeServerCreator,
  }
}
