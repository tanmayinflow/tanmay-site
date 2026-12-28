import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const delta=JSON.parse(readFileSync(new URL('./lsit-edge-refinement-2026-11-11.json',import.meta.url)));
const shadow=JSON.parse(readFileSync(new URL('./lsit-shadow-2026-11-11.json',import.meta.url)));
export function restoreLsitEdges(path,bytes){
 if(path===shadow.path){
  // Undo only the Practice foreground treatment before checking the frozen shadow baseline.
  const original=bytes.toString().replace('filter:grayscale(1) brightness(1.04)\n    drop-shadow(0 2px', 'filter:drop-shadow(0 2px');
  if(createHash('sha256').update(original).digest('hex')===shadow.afterSha256)return Buffer.from(shadow.before,'base64');
 }
 return path===delta.path&&createHash('sha256').update(bytes).digest('hex')===delta.afterSha256?Buffer.from(delta.before,'base64'):bytes;
}
