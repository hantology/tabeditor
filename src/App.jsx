// ============================================
// App.jsx — 메인 화면 (곡 설정 ↔ 에디터 전환)
// ============================================

import { useState } from 'react'
import SongSetup from './components/SongSetup'
import TabGrid from './components/TabGrid'
import { STANDARD_TUNING } from './utils/tuning'
import { downloadJSON, uploadJSON, tempSave } from './utils/fileIO'

// 새 곡 기본 데이터
const DEFAULT_SONG = {
  title: '',
  bpm: 120,
  timeSignatureTop: 4,
  timeSignatureBottom: 4,
  tuningPreset: 'standard',
  tuning: STANDARD_TUNING,
}

export default function App() {
  // 현재 화면: 'setup' (곡 설정) 또는 'editor' (에디터)
  const [screen, setScreen] = useState('setup')
  // 곡 데이터
  const [songData, setSongData] = useState(DEFAULT_SONG)

  // 곡 설정 완료 → 에디터로 이동
  const handleStart = () => {
    if (!songData.title.trim()) return
    setScreen('editor')
  }

  // 설정 화면으로 돌아가기
  const handleBack = () => {
    setScreen('setup')
  }

  // JSON 저장
  const handleSave = () => {
    const filename = `${songData.title || 'untitled'}.json`
    downloadJSON(songData, filename)
  }

  // JSON 불러오기
  const handleLoad = async () => {
    try {
      const data = await uploadJSON()
      setSongData(data)
      setScreen('editor')
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* 상단 헤더 */}
      <header className="bg-gray-800 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold">🎸 Tab Editor</h1>
          {screen === 'editor' && (
            <span className="text-gray-400 text-sm">— {songData.title}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {screen === 'editor' && (
            <>
              <button
                onClick={handleBack}
                className="px-3 py-1 text-sm bg-gray-700 hover:bg-gray-600 
                           rounded transition-colors"
              >
                ← 설정
              </button>
              <button
                onClick={handleSave}
                className="px-3 py-1 text-sm bg-green-600 hover:bg-green-700 
                           rounded transition-colors"
              >
                💾 저장
              </button>
            </>
          )}
          <button
            onClick={handleLoad}
            className="px-3 py-1 text-sm bg-gray-700 hover:bg-gray-600 
                       rounded transition-colors"
          >
            📂 불러오기
          </button>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      {screen === 'setup' && (
        <SongSetup
          songData={songData}
          onUpdate={setSongData}
          onStart={handleStart}
        />
      )}

      {screen === 'editor' && (
        <TabGrid
          tuning={songData.tuning}
          timeSignatureTop={songData.timeSignatureTop}
          timeSignatureBottom={songData.timeSignatureBottom}
        />
      )}
    </div>
  )
}