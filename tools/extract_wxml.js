#!/usr/bin/env node
/*
 * 从 page-frame.html 中执行原始 $gwx/$gwx_XC_* 模板生成器，
 * 导出每个 .wxml 的编译期结构（__WXML_GLOBAL__.ops_set），
 * 供 tools/wxml_render.py 还原为可读 WXML。
 * 用法: node tools/extract_wxml.js <out.json>
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(ROOT, 'page-frame.html'), 'utf8');

// 截取所有 gwx 生成器函数定义（$gwx 与 $gwx_XC_0..9）
function extractFn(name) {
  const re = new RegExp(name.replace(/\$/g, '\\$') + '\\s*=\\s*function\\s*\\(', 'g');
  const m = re.exec(src);
  if (!m) return null;
  let i = src.indexOf('(', m.index);
  // 匹配参数括号
  let depth = 0, j = i;
  for (; j < src.length; j++) {
    if (src[j] === '(') depth++;
    else if (src[j] === ')') { depth--; if (depth === 0) break; }
  }
  const params = src.slice(i + 1, j);
  const b = src.indexOf('{', j);
  depth = 0;
  let k = b, inStr = null, line = false, block = false;
  for (; k < src.length; k++) {
    const c = src[k];
    if (line) { if (c === '\n') line = false; continue; }
    if (block) { if (c === '*' && src[k+1] === '/') { block = false; k++; } continue; }
    if (inStr) { if (c === '\\') { k++; continue; } if (c === inStr) inStr = null; continue; }
    if (c === '"' || c === "'" || c === '`') { inStr = c; continue; }
    if (c === '/' && src[k+1] === '/') { line = true; k++; continue; }
    if (c === '/' && src[k+1] === '*') { block = true; k++; continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) break; }
  }
  return { params, body: src.slice(b + 1, k) };
}

const names = ['$gwx'].concat(Array.from({length: 10}, (_, i) => '$gwx_XC_' + i));
const stubArgs = names.map(() => undefined);
const fns = {};
for (const n of names) {
  const e = extractFn(n);
  if (!e) { console.error('missing', n); continue; }
  // eslint-disable-next-line no-new-func
  fns[n] = new Function(...e.params.split(',').map(s => s.trim()), e.body);
}

global.__WXML_GLOBAL__ = {
  ops_set: {}, ops_cached: {}, envs: {}, funcs: {}, templates: {},
  h: {}, hooks: {}, cssSets: {}, jsSets: {}, data: {}, op: {}, nodes: {}
};
global.__vd_version_info__ = { delayedGwx: false };
const noop = () => {};
const rt = (tag, attrs, gs) => ({ tag, attrs });
const helpers = {
  _v: v => v, _gv: (s, k) => undefined, _gd: d => d, _o: o => o, _m: m => m,
  _r: r => r, _rz: r => r, _1: x => x, _2: x => x, _af: a => a, _ai: a => a,
  _grp: g => g, _gapi: g => g, _w: w => w, _wp: w => w, _wl: w => w,
  _ca: c => c, _da: d => d, _tsd: t => t, _ev: e => e, _ic: () => '', _ixc: () => '',
  gra: () => '', grb: () => '', nv_JSON: JSON, nv_getDate: Date, nv_getRegExp: RegExp,
  nv_console: console, nv_parseInt: parseInt, nv_parseFloat: parseFloat,
  nv_isNaN: isNaN, nv_isFinite: isFinite, nv_decodeURI: decodeURI,
  nv_decodeURIComponent: decodeURIComponent, nv_encodeURI: encodeURI,
  nv_encodeURIComponent: encodeURIComponent,
};

// 注册关系：从 app-service.js 的 __wxAppCode__[...] = $gwx_XC_N('./x.wxml') 行解析
const svc = fs.readFileSync(path.join(ROOT, 'app-service.js'), 'utf8');
const regRe = /__wxAppCode__\['([^']+\.wxml)'\]\s*=\s*(\$gwx(?:_XC_\d+)?)\('\.\/([^']+)'\)/g;
const seen = new Set();
const out = {};
let m;
while ((m = regRe.exec(svc))) {
  const [_, key, fnName, rel] = m;
  if (seen.has(key)) continue;
  seen.add(key);
  const fn = fns[fnName];
  if (!fn) { out[key] = { error: 'generator missing: ' + fnName }; continue; }
  try {
    fn('./' + rel, global.__WXML_GLOBAL__);
    out[key] = { ops: global.__WXML_GLOBAL__.ops_set[fnName] || null };
  } catch (err) {
    out[key] = { error: String(err && err.stack || err) };
  }
}
fs.writeFileSync(process.argv[2] || path.join(ROOT, 'reconstruction/_runtime/wxml_ops.json'),
  JSON.stringify(out, null, 1));
console.log('dumped', Object.keys(out).length, 'wxml entries');
for (const [k, v] of Object.entries(out)) {
  console.log(k, v.error ? 'ERROR: ' + v.error.split('\n')[0] : (v.ops ? v.ops.length + ' ops' : 'no ops'));
}
