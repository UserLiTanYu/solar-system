#!/usr/bin/env node
/**
 * 基础冒烟测试：
 *  - 配置中包含 8 大行星
 *  - main.js 使用外部配置
 *  - build.js 能成功生成 index.html
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');

const config = fs.readFileSync(path.join(SRC, 'config.js'), 'utf8');
const main = fs.readFileSync(path.join(SRC, 'main.js'), 'utf8');

// 1. 配置中包含 8 大行星
const keys = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
for (const key of keys) {
  assert(config.includes(`key:'${key}'`), `config.js 缺少行星 ${key}`);
}

// 2. main.js 使用外部配置
assert(main.includes('window.SOLAR_CONFIG.planetDefs'), 'main.js 未引用 window.SOLAR_CONFIG.planetDefs');

// 3. 构建脚本可生成 index.html
execSync('node build.js', { cwd: ROOT, stdio: 'pipe' });
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
assert(html.includes('SOLAR SYSTEM'), 'index.html 缺少标题');
assert(html.includes('window.SOLAR_CONFIG'), 'index.html 未包含配置');

console.log('✅ smoke tests passed');
