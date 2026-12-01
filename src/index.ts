import { readConfig } from "./common/config.js";
import { makeBedrockServer } from "./core/models/server/bedrock-server-creator.js";
import { makeJavaServer } from "./core/models/server/java-server-creator.js";

const config = readConfig();
config.serverPath = `${process.cwd()}/dev/servers`

// const test = makeBedrockServer();
// test.create(`${config.serverPath}/test`, config.bedrockServerUrl.linux)

const test = makeBedrockServer();
// await test.create(config.serverPath, config.bedrockServerUrl.win)
await test.start(config.serverPath)