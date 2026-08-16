#!/usr/bin/env node
/**
 * 构建脚本：将 src/ 下的模块打包成单文件 index.html
 *
 * 用法：
 *   node build.js
 *
 * 输出：
 *   index.html（自包含，双击可用）
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');

function read(file) {
  return fs.readFileSync(path.join(SRC, file), 'utf8');
}

const template = read('template.html');
const style = read('style.css');
const config = read('config.js');
const main = read('main.js');

const html = template
  .replace('{{STYLE}}', style)
  .replace('{{SCRIPTS}}', config + '\n' + main);

const out = path.join(ROOT, 'index.html');
fs.writeFileSync(out, html, 'utf8');
console.log(`built ${out} (${Buffer.byteLength(html)} bytes)`);
