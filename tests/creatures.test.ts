// 실행: node --experimental-strip-types --test tests/creatures.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { findCreature } from '../src/lib/creatures.ts';

const label = (title: string) => findCreature(title, 1)?.label;

test('제목의 주인공을 고른다', () => {
  assert.equal(label('Giant Triceratops skeleton reveals dangerous prey for T. rex'), 'Triceratops');
  assert.equal(label('This 31-foot “terror croc” ate dinosaurs'), 'Crocodilian');
  assert.equal(label('Heron-like, fish-eating dinosaur discovered in Argentina'), 'Dinosaur');
  assert.equal(label('Rare insect reveals a new species from the dinosaur age'), 'Insect');
  assert.equal(label('Fixing a hole in vertebrate evolution'), undefined);
});

test('규칙에 적힌 그림 파일이 모두 있다', () => {
  const source = readFileSync(new URL('../src/lib/creatures.ts', import.meta.url), 'utf8');
  const images = [...source.matchAll(/\/i, '([a-z]+)'/g)].map((m) => m[1]);
  assert.ok(images.length > 30);
  for (const name of images) assert.ok(existsSync(new URL(`../public/creatures/${name}.svg`, import.meta.url)), name);
});
