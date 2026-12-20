import { execFile } from 'child_process';
import { promisify } from 'util';
import sevenZip from '7zip-bin';
import { ExitCode } from "../../common/error-code.js";
import { Archiver } from './archiver.js';

const execFileAsync = promisify(execFile);

export function makeSevenZipArchiver(): Archiver {
  return {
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
  console.log(`${(new Date()).toLocaleTimeString("ja-JP")} [start archive]:archive:${sourceDir}, outputPath:${outputPath}`)
  const ARCHIVE_OPTIONS = ['a','-t7z','-mx=9','-mmt=on'];
  try{
    await execFileAsync(sevenZip.path7za, [...ARCHIVE_OPTIONS, outputPath, sourceDir]);
    console.log(`${(new Date()).toLocaleTimeString("ja-JP")} [end archive]`)
  }catch{
    console.error(`${(new Date()).toLocaleTimeString("ja-JP")} [archive]ERROR`)
    return Promise.resolve(ExitCode.ERROR)
  }
  console.log(`${(new Date()).toLocaleTimeString("ja-JP")} [archive]Success`)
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