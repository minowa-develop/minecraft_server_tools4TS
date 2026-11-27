import { makeJavaServer } from "./core/models/server/java-server-creator.js";

const test = makeJavaServer();
test.create("hoge", "nyaa")