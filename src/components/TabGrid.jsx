// ============================================
// TabGrid.jsx — TAB 6×16 그리드 에디터 (M2)
// 6줄 × 16칸 그리드에 프렛 번호 입력
// ============================================

import { useState, useRef, useEffect } from 'react'
import { getStringLabels } from '../utils/tuning'

// 음표 종류 목록
const NOTE_TYPES = [
  { id: 'whole', label: '온음표', beats: 4, symbol: '𝅝' },
  { id: 'half', label: '2분음표', beats: 2, symbol: '𝅗𝅥' },
  { id: 'quarter', label: '4분음표', beats: 1, symbol: '♩' },
  { id: 'eighth', label: '8분음표', beats: 0.5, symbol: '♪' },
  { id: 'sixteenth', label: '16분음표', beats: 0.25, symbol: '𝅘𝅥𝅯' },
]

// 빈 마디 생성 (6줄 × 16칸, 모두 null)
function createEmptyMeasure() {
  return {
    notes: Array(16).fill(null).map(() => ({
      frets: Array(6).fill(null), // 6줄 각각의 프렛 번호 (null = 안침)
      noteType: null,             // 음표 종류 (null = 아직 미지정)
    })),
  }
}

export default function TabGrid({ tuning, timeSignatureTop, timeSignatureBottom }) {
  // 마디 목록 (처음엔 1마디)
  const [measures, setMeasures] = useState([createEmptyMeasure()])
  // 현재 선택된 셀: { measure, col, row }
  const [selectedCell, setSelectedCell] = useState(null)
  // 현재 선택된 음표 종류 (박자 지정용)
  const [selectedNoteType, setSelectedNoteType] = useState('quarter')

  const gridRef = useRef(null)

  // 줄 이름 (튜닝에 따라 변경)
  // TAB은 1번줄(높은E)이 위에 오므로 reverse
  const stringLabels = getStringLabels(tuning).slice().reverse()

  // 셀 클릭 → 선택
  const handleCellClick = (measureIdx, col, row) => {
    setSelectedCell({ measure: measureIdx, col, row })
  }

  // 키보드 입력 처리
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedCell) return

      const { measure, col, row } = selectedCell
      const newMeasures = [...measures]
      const cell = newMeasures[measure].notes[col]

      // 숫자 입력 (0~24 프렛)
      if (/^[0-9]$/.test(e.key)) {
        const currentFret = cell.frets[row]
        let newFret

        // 이미 숫자가 있으면 두 자리로 합치기 (예: 1 → 12)
        if (currentFret !== null && currentFret < 10) {
          newFret = currentFret * 10 + Number(e.key)
          if (newFret > 24) newFret = Number(e.key) // 24 초과하면 새 숫자로
        } else {
          newFret = Number(e.key)
        }

        cell.frets[row] = newFret
        setMeasures(newMeasures)
      }

      // Delete/Backspace → 현재 셀 프렛 삭제
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault()
        cell.frets[row] = null
        setMeasures(newMeasures)
      }

      // 방향키 이동
      if (e.key === 'ArrowRight' && col < 15) {
        setSelectedCell({ measure, col: col + 1, row })
      }
      if (e.key === 'ArrowLeft' && col > 0) {
        setSelectedCell({ measure, col: col - 1, row })
      }
      if (e.key === 'ArrowDown' && row < 5) {
        setSelectedCell({ measure, col, row: row + 1 })
      }
      if (e.key === 'ArrowUp' && row > 0) {
        setSelectedCell({ measure, col, row: row - 1 })
      }

      // Tab → 다음 칸으로
      if (e.key === 'Tab') {
        e.preventDefault()
        if (col < 15) {
          setSelectedCell({ measure, col: col + 1, row })
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedCell, measures])

  // 선택된 칸에 음표 종류 지정
  const assignNoteType = () => {
    if (!selectedCell) return
    const { measure, col } = selectedCell
    const newMeasures = [...measures]
    newMeasures[measure].notes[col].noteType = selectedNoteType
    setMeasures(newMeasures)
  }

  // 마디 추가
  const addMeasure = () => {
    setMeasures([...measures, createEmptyMeasure()])
  }

  // 마디 삭제
  const removeMeasure = (idx) => {
    if (measures.length <= 1) return // 최소 1마디 유지
    const newMeasures = measures.filter((_, i) => i !== idx)
    setMeasures(newMeasures)
    setSelectedCell(null)
  }

  return (
    <div className="p-4" ref={gridRef}>
      {/* 음표 종류 선택 팔레트 */}
      <div className="mb-4 flex items-center gap-2 flex-wrap">
        <span className="text-sm text-gray-400 mr-2">음표 종류:</span>
        {NOTE_TYPES.map(nt => (
          <button
            key={nt.id}
            onClick={() => setSelectedNoteType(nt.id)}
            className={`px-3 py-1 rounded text-sm border transition-colors
              ${selectedNoteType === nt.id
                ? 'bg-blue-600 border-blue-500 text-white'
                : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'
              }`}
          >
            {nt.symbol} {nt.label}
          </button>
        ))}
        <button
          onClick={assignNoteType}
          disabled={!selectedCell}
          className="ml-2 px-3 py-1 bg-green-600 hover:bg-green-700 
                     disabled:bg-gray-600 disabled:cursor-not-allowed 
                     rounded text-sm transition-colors"
        >
          박자 지정
        </button>
      </div>

      {/* 마디별 그리드 */}
      {measures.map((measure, mIdx) => (
        <div key={mIdx} className="mb-6">
          {/* 마디 헤더 */}
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-gray-400">마디 {mIdx + 1}</span>
            <button
              onClick={() => removeMeasure(mIdx)}
              className="text-xs text-red-400 hover:text-red-300"
            >
              삭제
            </button>
          </div>

          {/* 음표 종류 표시 행 */}
          <div className="flex mb-1">
            <div className="w-8" /> {/* 줄 이름 자리 */}
            {measure.notes.map((note, col) => (
              <div
                key={col}
                className="w-10 text-center text-xs text-yellow-400"
              >
                {note.noteType
                  ? NOTE_TYPES.find(nt => nt.id === note.noteType)?.symbol || ''
                  : ''}
              </div>
            ))}
          </div>

          {/* 6줄 × 16칸 그리드 */}
          <div className="border border-gray-600 rounded overflow-hidden">
            {stringLabels.map((label, row) => (
              <div key={row} className="flex">
                {/* 줄 이름 */}
                <div className="w-8 flex items-center justify-center 
                               text-xs text-gray-400 bg-gray-800 border-r border-gray-600">
                  {label}
                </div>

                {/* 16칸 */}
                {measure.notes.map((note, col) => {
                  const isSelected =
                    selectedCell?.measure === mIdx &&
                    selectedCell?.col === col &&
                    selectedCell?.row === row
                  const fretValue = note.frets[row]

                  return (
                    <div
                      key={col}
                      onClick={() => handleCellClick(mIdx, col, row)}
                      className={`w-10 h-8 flex items-center justify-center 
                                 text-sm cursor-pointer border-r border-b border-gray-700
                                 transition-colors select-none
                                 ${isSelected
                                   ? 'bg-blue-600 text-white'
                                   : fretValue !== null
                                     ? 'bg-gray-700 text-green-400'
                                     : 'bg-gray-800 text-gray-500 hover:bg-gray-750'
                                 }`}
                    >
                      {fretValue !== null ? fretValue : '—'}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* 마디 추가 버튼 */}
      <button
        onClick={addMeasure}
        className="w-full p-2 border-2 border-dashed border-gray-600 
                   text-gray-400 hover:border-blue-500 hover:text-blue-400 
                   rounded transition-colors"
      >
        + 마디 추가
      </button>
    </div>
  )
}

// 마디 데이터를 외부에서 쓸 수 있도록 export
export { createEmptyMeasure, NOTE_TYPES }