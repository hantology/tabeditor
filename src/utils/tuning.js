// ============================================
// tuning.js — 기타 튜닝 & 음높이 계산
// ============================================

// 모든 음이름 (반음 단위, C0부터 시작)
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

// 표준 튜닝: 6번줄(낮은E)부터 1번줄(높은E)까지의 MIDI 번호
// MIDI: C4(가운데도) = 60, E2 = 40, A2 = 45, D3 = 50, G3 = 55, B3 = 59, E4 = 64
const STANDARD_TUNING = [40, 45, 50, 55, 59, 64]

// 자주 쓰는 튜닝 프리셋
export const TUNING_PRESETS = {
  standard: { name: 'Standard (EADGBE)', midi: [40, 45, 50, 55, 59, 64] },
  dropD: { name: 'Drop D (DADGBE)', midi: [38, 45, 50, 55, 59, 64] },
  halfDown: { name: 'Half Step Down (Eb)', midi: [39, 44, 49, 54, 58, 63] },
  openG: { name: 'Open G (DGDGBD)', midi: [38, 43, 50, 55, 59, 62] },
  openD: { name: 'Open D (DADF#AD)', midi: [38, 45, 50, 54, 57, 62] },
  dadgad: { name: 'DADGAD', midi: [38, 45, 50, 55, 57, 62] },
}

// MIDI 번호 → 음이름 + 옥타브 (예: 40 → "E2")
export function midiToNoteName(midi) {
  const octave = Math.floor(midi / 12) - 1
  const noteIndex = midi % 12
  return `${NOTE_NAMES[noteIndex]}${octave}`
}

// 줄 번호(0~5) + 프렛 번호 + 튜닝 → MIDI 번호
export function fretToMidi(stringIndex, fret, tuning = STANDARD_TUNING) {
  return tuning[stringIndex] + fret
}

// 줄 번호 + 프렛 번호 + 튜닝 → 음이름
export function fretToNoteName(stringIndex, fret, tuning = STANDARD_TUNING) {
  const midi = fretToMidi(stringIndex, fret, tuning)
  return midiToNoteName(midi)
}

// 줄 이름 표시용 (TAB 왼쪽에 보여줄 줄 이름)
export function getStringLabels(tuning = STANDARD_TUNING) {
  return tuning.map(midi => NOTE_NAMES[midi % 12])
}

export { STANDARD_TUNING }