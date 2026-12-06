declare module "archiver"{
  import { Transform } from "node:stream";
  import type { ZlibOptions } from "node:zlib";

  export interface ArchiverOptions {
    zlib?: ZlibOptions;
  }

  export class Archiver extends Transform {
    directory(
      dirpath: string,
      destpath: false | string
    ): this;

    pointer(): number;
    
    finalize(): Promise<void>;
    
    on(
      event: "error",
      listener: (error: Error) => void
    ): this;

  }

  export class ZipArchive extends Archiver {
    constructor(options?: ArchiverOptions);
  }
}