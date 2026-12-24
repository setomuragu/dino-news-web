// 기사 제목에서 생물을 찾아 카드 그림(public/creatures/*.svg)을 고릅니다.
// 그림은 PhyloPic(phylopic.org)의 퍼블릭 도메인/CC0 실루엣입니다.

export interface Creature {
  image: string;
  label: string;
  labelKo: string;
}

// [제목 패턴, 그림 파일, 카드 이름, 한국어 이름]. 여러 개가 맞으면 제목에 먼저 나온 것을 씁니다.
const RULES: [RegExp, string, string, string][] = [
  [/\bt[.\- ]*rex\b|tyrannosaur/i, 'trex', 'Tyrannosaur', '티라노사우루스류'],
  [/triceratops/i, 'triceratops', 'Triceratops', '트리케라톱스'],
  [/ceratops|horned dinosaur/i, 'triceratops', 'Horned dinosaur', '뿔공룡'],
  [/spinosaur/i, 'spinosaurus', 'Spinosaur', '스피노사우루스류'],
  [/stegosaur/i, 'stegosaurus', 'Stegosaur', '스테고사우루스류'],
  [/ankylosaur|arm(or|our)ed dinosaur/i, 'ankylosaur', 'Armored dinosaur', '갑옷공룡'],
  [/hadrosaur|duck-?bill|iguanodon/i, 'hadrosaur', 'Hadrosaur', '오리주둥이공룡'],
  [/sauropod|titanosaur|diplodoc|brachiosaur|long-necked dinosaur/i, 'sauropod', 'Sauropod', '용각류'],
  [/raptors?\b|dromaeosaur|troodon/i, 'raptor', 'Raptor', '랩터'],
  [/theropod|allosaur|carnosaur|abelisaur/i, 'theropod', 'Theropod', '수각류'],
  [/pterosaur|pterodactyl|pteranodon|flying reptile/i, 'pterosaur', 'Pterosaur', '익룡'],
  [/plesiosaur|elasmosaur|pliosaur/i, 'plesiosaur', 'Plesiosaur', '수장룡'],
  [/ichthyosaur/i, 'ichthyosaur', 'Ichthyosaur', '어룡'],
  [/mosasaur/i, 'mosasaur', 'Mosasaur', '모사사우루스류'],
  [/crocodil|\bcrocs?\b|alligator|caiman/i, 'crocodile', 'Crocodilian', '악어류'],
  [/\bsnakes?\b|serpent/i, 'snake', 'Snake', '뱀'],
  [/\blizards?\b|gecko/i, 'lizard', 'Lizard', '도마뱀'],
  [/turtle|tortoise/i, 'turtle', 'Turtle', '거북'],
  [/salamander|amphibian|\bfrogs?\b/i, 'amphibian', 'Amphibian', '양서류'],
  [/tetrapod/i, 'amphibian', 'Tetrapod', '사지동물'],
  [/megalodon|\bsharks?\b/i, 'shark', 'Shark', '상어'],
  [/\bfish(es)?\b(?!-)|coelacanth/i, 'fish', 'Fish', '물고기'],
  [/penguin/i, 'penguin', 'Penguin', '펭귄'],
  [/\b(birds?|avian|owls?)\b|archaeopteryx/i, 'bird', 'Bird', '새'],
  [/\bwhales?\b|dolphin|cetacea/i, 'whale', 'Whale', '고래'],
  [/mammoth|mastodon/i, 'mammoth', 'Mammoth', '매머드'],
  [/\bbears?\b(?! (witness|on\b))/i, 'bear', 'Bear', '곰'],
  [/sab(er|re)-?tooth|smilodon/i, 'sabertooth', 'Saber-toothed cat', '검치호'],
  [/denisovan|neandert(h)?al|hominins?\b|hominids?\b|\bhomo\b|\bhumans?\b|australopith/i, 'human', 'Human family', '인류'],
  [/\bmammals?\b|mammalian|\brodents?\b/i, 'mammal', 'Mammal', '포유류'],
  [/octopus/i, 'octopus', 'Octopus', '문어'],
  [/ammonite|ammonoid|nautil|cephalopod|squid/i, 'ammonite', 'Cephalopod', '두족류'],
  [/\bsnails?\b|gastropod/i, 'snail', 'Snail', '달팽이'],
  [/trilobite/i, 'trilobite', 'Trilobite', '삼엽충'],
  [/\bcambrian/i, 'cambrian', 'Cambrian life', '캄브리아기 생물'],
  [/scorpion/i, 'scorpion', 'Scorpion', '전갈'],
  [/\bspiders?\b|arachnid/i, 'spider', 'Spider', '거미'],
  [/\bants?\b/i, 'ant', 'Ant', '개미'],
  [/\binsects?\b|dragonfl|beetle|\b(wasp|bee)s?\b/i, 'insect', 'Insect', '곤충'],
  [/ginkgo/i, 'ginkgo', 'Ginkgo', '은행나무'],
  [/\bferns?\b|\bplants?\b(?!-)|flower|\btrees?\b(?! of life)|\bforests?\b/i, 'plant', 'Plant', '식물'],
];

const ANY_DINOSAUR = ['trex', 'stegosaurus', 'sauropod', 'theropod', 'hadrosaur', 'ankylosaur'];

// 시대나 비유를 가리킬 뿐, 기사의 주인공이 아닌 표현
const NOT_SUBJECT = /(age|era|time|days|reign) of (the )?dinosaurs?|dinosaur[- ](age|era)\b|before (the )?dinosaurs?|(human )?family tree/gi;

export function findCreature(title: string, id: number): Creature | null {
  const text = title.replace(NOT_SUBJECT, (m) => (/human/i.test(m) ? 'human' : ''));

  let best: (Creature & { at: number }) | null = null;
  for (const [pattern, image, label, labelKo] of RULES) {
    const at = text.search(pattern);
    if (at >= 0 && (!best || at < best.at)) best = { at, image, label, labelKo };
  }
  if (best) return best;

  if (/dinosaur/i.test(text)) return { image: ANY_DINOSAUR[id % ANY_DINOSAUR.length], label: 'Dinosaur', labelKo: '공룡' };
  return null;
}
