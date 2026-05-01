// ============================================
// SongSetup.jsx — 곡 설정 화면 (M1)
// 제목, BPM, 박자표, 튜닝 설정
// ============================================

import { TUNING_PRESETS } from '../utils/tuning'

export default function SongSetup({ songData, onUpdate, onStart }) {
  // 입력값 변경 처리
  const handleChange = (field, value) => {
    onUpdate({ ...songData, [field]: value })
  }

  // 튜닝 프리셋 변경
  const handleTuningChange = (presetKey) => {
    const preset = TUNING_PRESETS[presetKey]
    onUpdate({
      ...songData,
      tuningPreset: presetKey,
      tuning: preset.midi,
    })
  }

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-gray-800 rounded-lg">
      <h2 className="text-xl font-bold mb-6">🎸 새 곡 만들기</h2>

      {/* 곡 제목 */}
      <div className="mb-4">
        <label className="block text-sm text-gray-400 mb-1">곡 제목</label>
        <input
          type="text"
          value={songData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="곡 제목을 입력하세요"
          className="w-full p-2 bg-gray-700 rounded border border-gray-600 
                     text-white focus:border-blue-500 focus:outline-none"
        />
      </div>

      {/* BPM */}
      <div className="mb-4">
        <label className="block text-sm text-gray-400 mb-1">
          BPM: {songData.bpm}
        </label>
        <input
          type="range"
          min="40"
          max="240"
          value={songData.bpm}
          onChange={(e) => handleChange('bpm', Number(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>40</span>
          <span>240</span>
        </div>
      </div>

      {/* 박자표 */}
      <div className="mb-4">
        <label className="block text-sm text-gray-400 mb-1">박자표</label>
        <div className="flex items-center gap-2">
          <select
            value={songData.timeSignatureTop}
            onChange={(e) => handleChange('timeSignatureTop', Number(e.target.value))}
            className="p-2 bg-gray-700 rounded border border-gray-600 text-white"
          >
            {[2, 3, 4, 5, 6, 7, 8, 9, 12].map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
          <span className="text-xl">/</span>
          <select
            value={songData.timeSignatureBottom}
            onChange={(e) => handleChange('timeSignatureBottom', Number(e.target.value))}
            className="p-2 bg-gray-700 rounded border border-gray-600 text-white"
          >
            {[2, 4, 8, 16].map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 튜닝 */}
      <div className="mb-6">
        <label className="block text-sm text-gray-400 mb-1">튜닝</label>
        <select
          value={songData.tuningPreset}
          onChange={(e) => handleTuningChange(e.target.value)}
          className="w-full p-2 bg-gray-700 rounded border border-gray-600 text-white"
        >
          {Object.entries(TUNING_PRESETS).map(([key, preset]) => (
            <option key={key} value={key}>{preset.name}</option>
          ))}
        </select>
      </div>

      {/* 시작 버튼 */}
      <button
        onClick={onStart}
        disabled={!songData.title.trim()}
        className="w-full p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 
                   disabled:cursor-not-allowed rounded font-bold transition-colors"
      >
        악보 만들기 시작 →
      </button>
    </div>
  )
}