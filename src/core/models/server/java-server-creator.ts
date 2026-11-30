import fs from "node:fs";
import path from "node:path";
import { Server, Starter } from "./server.js";
import { ExitCode } from "../../../common/error-code.js";
import { download } from "../../utils/downloader.js";
import { spawn } from "node:child_process";

function makeServerCreator(serverPath: string, moduleUrl: string): Promise<ExitCode> {
  if (fs.existsSync(serverPath)) {
    console.error("server already exists");
    return Promise.resolve(ExitCode.ERROR);
  }

  fs.mkdirSync(serverPath, { recursive: true });

  download(moduleUrl, serverPath);

  fs.writeFileSync(
    path.join(serverPath, "eula.txt"),
    "eula=true\n"
  );
  return Promise.resolve(ExitCode.SUCCESS);
} 

function makeServerStarter(javaPath?: string): Starter {
    return async (serverPath: string): Promise<ExitCode> => {
        const java = javaPath ?? "java";

        const serverProcess = spawn(
            java,
            [
                "-Xmx1024M",
                "-Xms1024M",
                "-jar",
                "server.jar",
                "nogui",
            ],
            {
                cwd: serverPath,
            }
        );

        serverProcess.stdout.on("data", (data) => {
            console.log(data.toString());
        });

        serverProcess.stderr.on("data", (data) => {
            console.error(data.toString());
        });

        return ExitCode.SUCCESS;
    };
}

export function makeJavaServer(javaPath?: string): Server {
  return {
    start: makeServerStarter(javaPath),
    create: makeServerCreator,
  }
}
