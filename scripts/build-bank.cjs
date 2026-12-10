#!/usr/bin/env node
'use strict';
// Mã hóa ngân hàng câu hỏi (questions.js + lessons-extra.js) thành bank.enc.json bằng AES-256-GCM.
// Chỉ bản mã được đưa lên GitHub Pages; khóa nằm trong Firestore (secrets/bank) và GitHub Secret BANK_KEY.
//
//   node scripts/build-bank.cjs --gen-key                  # in khóa mới (base64, 32 byte)
//   BANK_KEY=<khóa> node scripts/build-bank.cjs [đầu_ra]    # mặc định public-site/bank.enc.json
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SOURCES = ['questions.js', 'lessons-extra.js'];
// Ràng buộc ngữ cảnh: bản mã chỉ giải được bởi đúng phiên bản định dạng này.
const AAD = Buffer.from('biomaster11-bank-v1', 'utf8');

function encrypt(plaintext, keyBuf) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', keyBuf, iv);
  cipher.setAAD(AAD);
  const body = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final(), cipher.getAuthTag()]);
  return { v: 1, alg: 'AES-256-GCM', iv: iv.toString('base64'), ct: body.toString('base64') };
}

function main(argv) {
  if (argv.includes('--gen-key')) {
    process.stdout.write(crypto.randomBytes(32).toString('base64') + '\n');
    return 0;
  }
  const keyBuf = Buffer.from((process.env.BANK_KEY || '').trim(), 'base64');
  if (keyBuf.length !== 32) {
    console.error('BANK_KEY phải là chuỗi base64 giải ra đúng 32 byte (tạo bằng --gen-key). Từ chối build để không đưa dữ liệu ra ngoài.');
    return 1;
  }
  const plaintext = SOURCES.map((f) => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n;\n');
  const target = path.resolve(ROOT, argv.find((a) => !a.startsWith('--')) || 'public-site/bank.enc.json');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, JSON.stringify(encrypt(plaintext, keyBuf)) + '\n');
  console.log('Đã mã hóa ' + SOURCES.join(' + ') + ' -> ' + path.relative(ROOT, target));
  return 0;
}

process.exitCode = main(process.argv.slice(2));
