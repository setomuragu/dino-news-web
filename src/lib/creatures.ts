// 기사 제목에서 생물을 찾아 카드 그림(public/creatures/*.svg)을 고릅니다.
// 그림은 PhyloPic(phylopic.org)의 퍼블릭 도메인/CC0 실루엣입니다.

export interface Creature {
  image: string;
  label: string;
}

// [제목 패턴, 그림 파일, 카드 이름]. 여러 개가 맞으면 제목에 먼저 나온 것을 씁니다.
const RULES: [RegExp, string, string][] = [
  [/\bt[.\- ]*rex\b|tyrannosaur/i, 'trex', 'Tyrannosaur'],
  [/triceratops/i, 'triceratops', 'Triceratops'],
  [/ceratops|horned dinosaur/i, 'triceratops', 'Horned dinosaur'],
  [/spinosaur/i, 'spinosaurus', 'Spinosaur'],
  [/stegosaur/i, 'stegosaurus', 'Stegosaur'],
  [/ankylosaur|arm(or|our)ed dinosaur/i, 'ankylosaur', 'Armored dinosaur'],
  [/hadrosaur|duck-?bill|iguanodon/i, 'hadrosaur', 'Hadrosaur'],
  [/sauropod|titanosaur|diplodoc|brachiosaur|long-necked dinosaur/i, 'sauropod', 'Sauropod'],
  [/raptors?\b|dromaeosaur|troodon/i, 'raptor', 'Raptor'],
  [/theropod|allosaur|carnosaur|abelisaur/i, 'theropod', 'Theropod'],
  [/pterosaur|pterodactyl|pteranodon|flying reptile/i, 'pterosaur', 'Pterosaur'],
  [/plesiosaur|elasmosaur|pliosaur/i, 'plesiosaur', 'Plesiosaur'],
  [/ichthyosaur/i, 'ichthyosaur', 'Ichthyosaur'],
  [/mosasaur/i, 'mosasaur', 'Mosasaur'],
  [/crocodil|\bcrocs?\b|alligator|caiman/i, 'crocodile', 'Crocodilian'],
  [/\bsnakes?\b|serpent/i, 'snake', 'Snake'],
  [/\blizards?\b|gecko/i, 'lizard', 'Lizard'],
  [/turtle|tortoise/i, 'turtle', 'Turtle'],
  [/salamander|amphibian|\bfrogs?\b/i, 'amphibian', 'Amphibian'],
  [/tetrapod/i, 'amphibian', 'Tetrapod'],
  [/megalodon|\bsharks?\b/i, 'shark', 'Shark'],
  [/\bfish(es)?\b(?!-)|coelacanth/i, 'fish', 'Fish'],
  [/penguin/i, 'penguin', 'Penguin'],
  [/\b(birds?|avian|owls?)\b|archaeopteryx/i, 'bird', 'Bird'],
  [/\bwhales?\b|dolphin|cetacea/i, 'whale', 'Whale'],
  [/mammoth|mastodon/i, 'mammoth', 'Mammoth'],
  [/\bbears?\b(?! (witness|on\b))/i, 'bear', 'Bear'],
  [/sab(er|re)-?tooth|smilodon/i, 'sabertooth', 'Saber-toothed cat'],
  [/denisovan|neandert(h)?al|hominins?\b|hominids?\b|\bhomo\b|\bhumans?\b|australopith/i, 'human', 'Human family'],
  [/\bmammals?\b|mammalian|\brodents?\b/i, 'mammal', 'Mammal'],
  [/octopus/i, 'octopus', 'Octopus'],
  [/ammonite|ammonoid|nautil|cephalopod|squid/i, 'ammonite', 'Cephalopod'],
  [/\bsnails?\b|gastropod/i, 'snail', 'Snail'],
  [/trilobite/i, 'trilobite', 'Trilobite'],
  [/\bcambrian/i, 'cambrian', 'Cambrian life'],
  [/scorpion/i, 'scorpion', 'Scorpion'],
  [/\bspiders?\b|arachnid/i, 'spider', 'Spider'],
  [/\bants?\b/i, 'ant', 'Ant'],
  [/\binsects?\b|dragonfl|beetle|\b(wasp|bee)s?\b/i, 'insect', 'Insect'],
  [/ginkgo/i, 'ginkgo', 'Ginkgo'],
  [/\bferns?\b|\bplants?\b(?!-)|flower|\btrees?\b(?! of life)|\bforests?\b/i, 'plant', 'Plant'],
];

const ANY_DINOSAUR = ['trex', 'stegosaurus', 'sauropod', 'theropod', 'hadrosaur', 'ankylosaur'];

// 시대나 비유를 가리킬 뿐, 기사의 주인공이 아닌 표현
const NOT_SUBJECT = /(age|era|time|days|reign) of (the )?dinosaurs?|dinosaur[- ](age|era)\b|before (the )?dinosaurs?|(human )?family tree/gi;

export function findCreature(title: string, id: number): Creature | null {
  const text = title.replace(NOT_SUBJECT, (m) => (/human/i.test(m) ? 'human' : ''));

  let best: { at: number; image: string; label: string } | null = null;
  for (const [pattern, image, label] of RULES) {
    const at = text.search(pattern);
    if (at >= 0 && (!best || at < best.at)) best = { at, image, label };
  }
  if (best) return { image: best.image, label: best.label };

  if (/dinosaur/i.test(text)) return { image: ANY_DINOSAUR[id % ANY_DINOSAUR.length], label: 'Dinosaur' };
  return null;
}
