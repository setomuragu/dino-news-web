// 실행: node --experimental-strip-types --test tests/i18n.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { isTranslated } from '../src/lib/i18n.ts';

test('번역이 실패한 문장을 걸러낸다', () => {
  assert.equal(isTranslated('공룡 꼬리, 피레네산 포식자의 식사로 남은 이빨 자국 보존돼'), true);
  assert.equal(isTranslated('시베리아에서 발견된 Homo sapiens 화석의 새로운 연대 측정'), true);
  assert.equal(isTranslated("Schoolgirl's 화석 tooth likely came from a steppe mammoth, scientists say"), false);
  assert.equal(isTranslated('A macroscopic jellyfish from the early Cambrian of south China'), false);
  assert.equal(isTranslated(''), false);
});
