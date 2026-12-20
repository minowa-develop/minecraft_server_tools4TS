import { execFile } from 'child_process';
import { promisify } from 'util';
import sevenZip from '7zip-bin';
import { ExitCode } from "../../common/error-code.js";
import { Archiver } from './archiver.js';
import { makePinoLogger } from '../../logger/pino-logger.js';

const logger = makePinoLogger();

const execFileAsync = promisify(execFile);

export function makeSevenZipArchiver(): Archiver {
  return {
    extension: '7z',
    archive: archive,
  }
}

/**
 * ディレクトリを7z形式で圧縮する
 *
 * @param sourceDir 圧縮元ディレクトリ
 * @param outputPath 圧縮ファイルの配置先パス（.7z）
 */
async function archive(sourceDir: string, outputPath: string): Promise<ExitCode> {
  logger.info(`[archive]start archive:${sourceDir}, outputPath:${outputPath}`)
  const ARCHIVE_OPTIONS = ['a','-t7z','-mx=9','-mmt=on'];
  try{
    await execFileAsync(sevenZip.path7za, [...ARCHIVE_OPTIONS, outputPath, sourceDir]);
    logger.info(`[archive]end`)
  }catch{
    logger.error(`[archive]error`)
    return Promise.resolve(ExitCode.ERROR)
  }
  logger.info(`[archive]success`)
  return Promise.resolve(ExitCode.SUCCESS)
}

/**
 * ディレクトリを7z形式で解凍する
 *
 * @param source 解凍元D
 * @param outputPath 解凍先
 */
async function expand(source: string, outputPath: string): Promise<ExitCode> {
  const ARCHIVE_OPTIONS = ['x',`-o${outputPath}`];
  try{
    await execFileAsync(sevenZip.path7za, [...ARCHIVE_OPTIONS, source]);
  }catch{
    return Promise.resolve(ExitCode.ERROR)
  }
  return Promise.resolve(ExitCode.SUCCESS)
}