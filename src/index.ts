import { readConfig } from "./common/config.js";
import { makeSevenZipArchiver } from "./core/archive/7zip-archiver.js";
import { makeBedrockServer } from "./core/server/bedrock-server-creator.js";
import { makeJavaServer } from "./core/server/java-server-creator.js";

const config = readConfig();
config.serversPath = `${process.cwd()}/dev/servers`
config.backupPath = `${process.cwd()}/dev/backup`

// const test = makeBedrockServer();
// test.create(`${config.serversPath}/test`, config.bedrockServerUrl.linux)

// const test = makeBedrockServer();
// await test.create(`${config.serversPath}/test`, config.bedrockServerUrl.win)
// await test.start(`${config.serversPath}/test`)

const archiver = makeSevenZipArchiver();
await archiver.archive(`${config.serversPath}/test`, `${config.backupPath}/test`);