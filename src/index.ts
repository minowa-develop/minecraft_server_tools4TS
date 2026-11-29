import { readConfig } from "./common/config.js";
import { makeJavaServer } from "./core/models/server/java-server-creator.js";

const config = readConfig();
config.serverPath = `${process.cwd()}/dev/servers`

const test = makeJavaServer();
test.create(config.serverPath, config.javaServerUrl.linux)