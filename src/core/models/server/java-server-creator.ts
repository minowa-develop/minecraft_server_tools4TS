import fs from "node:fs";
import path from "node:path";
import { Server } from "./server.js";
import { ExitCode } from "../../../common/error-code.js";
import { download } from "../../utils/downloader.js";

function makeServerCreator(serverPath: string, moduleUrl: string): ExitCode {
  if (fs.existsSync(serverPath)) {
    console.error("server already exists");
    return ExitCode.ERROR;
  }

  fs.mkdirSync(serverPath, { recursive: true });

  await download(moduleUrl, serverPath);

  fs.writeFileSync(
    path.join(serverPath, "eula.txt"),
    "eula=true\n"
  );
  return ExitCode.SUCCESS;
} 

function makeServerStarter(serverPath: string): ExitCode {
  // if [ -e $path  ]
  // mkdir "$path"
  // curl "$JAVA_SERVER_URL" -OL
  // echo "eula=true" > eula.txt
  return 1;
} 

export function makeJavaServer(): Server {
  return {
    start: makeServerStarter,
    create: makeServerCreator,
  }
}
