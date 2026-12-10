// Dark Romance and its waltz share a Gothic palette, with different themes, accompaniment and form.
import { defineStyle } from './define.js'
import { keysComp, sectionPad, tonedArp, tonedBass } from './studio.js'

const minorKeys = ['Dm', 'Cm', 'Em', 'Gm', 'Am', 'Bm', 'Fm']
const moods = ['dark', 'classical', 'epic']
const names = [['velvet', 'ashen', 'moonlit', 'silver', 'hidden', 'crimson', 'vigil'], ['oath', 'chapel', 'vow', 'reliquary', 'nocturne', 'rose', 'lament']]
const waltzNames = [['ebony', 'candlelit', 'shadowed', 'winter', 'silent', 'ivory', 'hollow'], ['waltz', 'masque', 'ballroom', 'rose', 'dance', 'ribbon', 'veil']]

const theme = (id, title, per, chords, notes) => ({
  id, title, per, chords, notes, key: 'Dm', base: 'D4', feel: 'straight', modal: true, moods,
})

defineStyle('darkromance', {
  family: 'hall', after: 'romantic2', names,
  style: {
    label: 'Dark Romance', emoji: '🕯️', theme: 'gothic', bpm: [68, 80], keys: minorKeys, moods, swing: 0.5,
    about: 'мрачная романтическая баллада 4/4: виолончель и приглушённый рояль, низкие струнные и хор под сводами, редкие литавры и возвращение темы в кульминации',
    voicing: 'open', chordRange: [49, 73], bassRange: [28, 43], outroStretch: 1,
    themes: { 'darkromance-oath': 5, 'darkromance-reliquary': 4, 'darkromance-vigil': 4 },
    lead: ['cello2', 'cello2', 'violin2'], lead2: ['felt', 'oboe2', 'violin2'], counter: 'clarinet2',
    chords: ['romancekeys'], pad: ['romancechoir', 'romancechoir', 'waltzstrings'], bass: ['bowed2'], arp: ['romanceharp'], texture: [null], kit: 'orchestral',
    forms: [
      [['chapel', 4, 'intro', 0], ['oath', 8, 'theme', 1], ['answer', 8, 'themeB', 2], ['ruins', 6, 'bridge', 1], ['vigil', 4, 'break', 0], ['finale', 8, 'final', 3], ['embers', 8, 'outro', 0]],
      [['candlelight', 4, 'intro', 0], ['vigil', 8, 'theme', 1], ['letter', 8, 'themeB', 2], ['procession', 6, 'bridge', 2], ['stillness', 4, 'break', 0], ['finale', 8, 'final', 3, { canon: true }], ['afterglow', 8, 'outro', 0]],
    ],
    comp: {
      0: [[0, 0.37, 3.7]], 1: [[0, 0.52, 2.9]],
      2: [[0, 0.57, 2.3], [2.5, 0.36, 1.3]], 3: [[0, 0.67, 1.8], [2, 0.48, 1.8]],
    },
    bassline: [[0, 'R', 3.65]], arpStep: 0.5, arpPoly: false,
    drums: { light: {}, full: { timp: 'x---------------' }, busy: { timp: 'x---------o-----' }, fill: { timp: '------------o-x-' } },
    kitSound: { gain: 1.55 },
    gains: { lead: 1.1, lead2: 1.06, counter: 0.74, chords: 0.95, pad: 0.75, bass: 1.27, arp: 0.83 },
  },
  themes: [
    theme('darkromance-oath', 'A Vow at Dusk (Клятва в сумерках)', 4, ['iadd9', 'VI', 'iv', 'V7', 'i', 'III', 'V7', 'i'],
      [[0, 7, 2.5], [2.5, 5, 0.5], [3, 3, 0.8], [4, 3, 1.5], [6, 0, 1.8],
        [8, 5, 1.6], [10, 8, 1.5], [11.5, 7, 0.5], [12, 7, 1.5], [14, 5, 1.4], [15.5, -1, 0.5],
        [16, 0, 2.75], [19, 2, 0.5], [19.5, 3, 0.5], [20, 7, 1.7], [22, 10, 1.6],
        [24, 7, 1.75], [26, 5, 1.4], [27.5, 11, 0.5], [28, 12, 3.6]]),
    theme('darkromance-reliquary', 'Silver Reliquary (Серебряный реликварий)', 4, ['i', 'iv', 'VI', 'V7', 'i', 'VII', 'V7', 'i'],
      [[0, 0, 1.5], [2, 3, 0.75], [3, 7, 0.75], [4, 8, 2.5], [7, 5, 0.8],
        [8, 3, 1.25], [9.5, 0, 0.5], [10, 3, 1.5], [12, 5, 1.5], [14, 7, 1.25], [15.5, 11, 0.5],
        [16, 12, 2.5], [19, 7, 0.65], [20, 10, 1.7], [22, 5, 1.55],
        [24, 7, 1.85], [26, 2, 1.4], [27.5, -1, 0.5], [28, 0, 3.7]]),
    theme('darkromance-vigil', 'The Night Vigil (Ночной дозор)', 4, ['i', 'III', 'VI', 'iv', 'i', 'iiø7', 'V7', 'i'],
      [[0, -5, 2.7], [3, 0, 0.8], [4, 3, 2.5], [7, 5, 0.8], [8, 8, 1.8], [10, 12, 1.75],
        [12, 17, 2.6], [15, 15, 0.75], [16, 15, 1.75], [18, 12, 1.6],
        [20, 14, 1.1], [21.25, 12, 0.5], [22, 8, 1.8], [24, 7, 2], [26, 11, 1.6],
        [28, 12, 3.75]]),
  ],
  chords: {
    romancekeys: keysComp('feltTone', { color: '#e7c8ac', gain: 1.38, low: 0.35, soft: 0.08, roll: 0.045, in: 'hall', wet: 0.27, release: 0.5 }),
  },
  pads: {
    romancechoir: sectionPad([['ooh', 4, 0, 0.72, { centre: -0.28 }], ['mm', 3, -12, 0.6, { centre: 0.25 }]],
      { color: '#c2a6d9', in: 'cathedral', wet: 0.39, gain: 1.12, always: true }),
  },
  arps: {
    romanceharp: tonedArp('harpTone', { color: '#d1a8b5', gain: 0.56, pattern: [0, 2, 1, 3], rate: 1, up: 12,
      roles: ['intro', 'themeB', 'bridge', 'final', 'outro'], in: 'hall', wet: 0.32 }),
  },
})

const waltzComp = {
  0: [[0, 0.32, 2.4]],
  1: [[1, 0.58, 0.75], [2, 0.40, 0.72]],
  2: [[1, 0.65, 0.76], [2, 0.48, 0.75]],
  3: [[1, 0.72, 0.8], [2, 0.53, 0.78]],
}
const waltzBass = [[0, 'R', 0.92]]

defineStyle('darkromancewaltz', {
  family: 'hall', after: 'darkromance', names: waltzNames,
  style: {
    label: 'Dark Romance Waltz', emoji: '🎻', theme: 'gothic', bpm: [132, 156], keys: minorKeys, moods, swing: 0.5,
    meters: ['3/4'],
    about: 'готический вальс 3/4: пиццикато на первую долю, рояль на вторую и третью, скрипка и виолончель ведут танец в сумрачном зале',
    voicing: 'close', chordRange: [53, 75], bassRange: [32, 43], outroStretch: 1,
    themes: { 'darkwaltz-masque': 5, 'darkwaltz-mirror': 4, 'darkwaltz-rose': 4 },
    lead: ['violin2', 'violin2', 'cello2'], lead2: ['cello2', 'oboe2'], counter: 'clarinet2',
    chords: ['waltzkeys'], pad: ['waltzstrings'], bass: ['waltzpizz'], arp: ['waltzcelesta'], texture: [null], kit: 'orchestral',
    forms: [
      [['empty hall', 4, 'intro', 0], ['first dance', 8, 'theme', 1], ['masked guests', 8, 'themeB', 2], ['mirror', 8, 'bridge', 2], ['balcony', 4, 'break', 0], ['finale', 12, 'final', 3], ['last bow', 4, 'outro', 0]],
      [['invitation', 4, 'intro', 0], ['velvet steps', 8, 'theme', 2], ['second dance', 8, 'themeB', 1], ['corridor', 8, 'bridge', 2], ['the pause', 4, 'break', 0], ['finale', 12, 'final', 3, { canon: true }], ['candle goes out', 4, 'outro', 0]],
    ],
    // These are the accompaniment for an explicitly selected meter other than the default 3/4.
    comp: { 0: [[0, 0.35, 3.4]], 1: [[1, 0.56, 0.7], [3, 0.43, 0.7]], 2: [[1, 0.63, 0.8], [3, 0.48, 0.8]], 3: [[1, 0.7, 0.8], [3, 0.52, 0.8]] },
    bassline: [[0, 'R', 0.9], [2, 'R', 0.85]], arpStep: 0.5, arpPoly: false,
    drums: { light: {}, full: {}, busy: { timp: 'x---------------' }, fill: { timp: '------------o---' } },
    gains: { lead: 1.12, lead2: 0.92, counter: 0.68, chords: 1.0, pad: 0.58, bass: 1.20, arp: 0.71 },
  },
  // Two generator beats become the three waltz beats. The onsets at 0, 1/2 and 1 land on beats 1, 2 and 3.
  themes: [
    theme('darkwaltz-masque', 'The Velvet Masque (Бархатный маскарад)', 2, ['i', 'V7', 'i', 'VI', 'iv', 'i', 'V7', 'i'],
      [[0, 7, 0.9], [1, 8, 0.5], [1.5, 7, 0.5], [2, 5, 1.4], [3.5, 2, 0.5],
        [4, 3, 1], [5, 7, 0.75], [6, 8, 1], [7, 12, 0.75],
        [8, 17, 1.15], [9.5, 15, 0.45], [10, 15, 0.85], [11, 12, 0.85], [12, 11, 1], [13, 14, 0.7],
        [14, 12, 1.85]]),
    theme('darkwaltz-mirror', 'An Empty Mirror (Пустое зеркало)', 2, ['i', 'iv', 'VI', 'V7', 'i', 'III', 'V7', 'i'],
      [[0, 0, 0.95], [1, 3, 0.5], [1.5, 7, 0.45], [2, 5, 1.05], [3.5, 7, 0.45],
        [4, 8, 1.30], [5.5, 10, 0.45], [6, 11, 0.9], [7, 14, 0.56], [7.6, 11, 0.35],
        [8, 12, 1.5], [9.5, 7, 0.45], [10, 10, 1], [11, 15, 0.8], [12, 14, 1.15], [13.5, 11, 0.43],
        [14, 12, 1.87]]),
    theme('darkwaltz-rose', 'The Last Rose (Последняя роза)', 2, ['i', 'III', 'iv', 'V7', 'VI', 'iiø7', 'V7', 'i'],
      [[0, 3, 0.9], [1, 2, 0.45], [1.5, 0, 0.45], [2, 3, 0.9], [3, 7, 0.7],
        [4, 8, 1], [5, 5, 0.72], [6, 7, 1.34], [7.5, 11, 0.44],
        [8, 12, 0.9], [9, 15, 0.68], [10, 14, 0.9], [11, 17, 0.75], [12, 17, 1.2], [13.5, 11, 0.42],
        [14, 12, 1.9]]),
  ],
  chords: {
    waltzkeys: keysComp('grandTone', { color: '#ead3bb', gain: 1.04, roll: 0.018, in: 'hall', wet: 0.24, release: 0.24, waltz: waltzComp }),
  },
  pads: {
    waltzstrings: sectionPad([['violas', 3, 0, 0.85, { centre: -0.27 }], ['violins', 3, 0, 0.58, { centre: 0.31 }]],
      { color: '#bb819e', in: 'hall', wet: 0.27, always: true }),
  },
  basses: {
    waltzpizz: tonedBass('pizzTone', { color: '#ba9484', gain: 1.18, in: 'hall', wet: 0.18, release: 0.10, waltz: waltzBass }),
  },
  arps: {
    waltzcelesta: tonedArp('celestaTone', { color: '#d5c8f0', gain: 0.42, pattern: [0, 2, 1], rate: 1.5, up: 12,
      roles: ['intro', 'bridge', 'break', 'final', 'outro'], in: 'hall', wet: 0.3 }),
  },
})
