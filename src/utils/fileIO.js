// ============================================
// fileIO.js — JSON 저장/불러오기 + sessionStorage 임시저장
// ============================================

// ---- JSON 파일 다운로드 ----
export function downloadJSON(data, filename = 'tab-project.json') {
  const json = JSON.stringify(data, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)

  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()

  URL.revokeObjectURL(url)
}

// ---- JSON 파일 업로드 ----
export function uploadJSON() {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'

    input.onchange = (e) => {
      const file = e.target.files[0]
      if (!file) {
        reject(new Error('파일이 선택되지 않았습니다'))
        return
      }

      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result)
          resolve(data)
        } catch (err) {
          reject(new Error('잘못된 JSON 파일입니다'))
        }
      }
      reader.onerror = () => reject(new Error('파일 읽기 실패'))
      reader.readAsText(file)
    }

    input.click()
  })
}

// ---- sessionStorage 임시저장 ----
const TEMP_SAVE_KEY = 'tabeditor_temp'

export function tempSave(data) {
  try {
    sessionStorage.setItem(TEMP_SAVE_KEY, JSON.stringify(data))
  } catch (err) {
    console.warn('임시저장 실패:', err)
  }
}

export function tempLoad() {
  try {
    const saved = sessionStorage.getItem(TEMP_SAVE_KEY)
    return saved ? JSON.parse(saved) : null
  } catch (err) {
    console.warn('임시저장 불러오기 실패:', err)
    return null
  }
}

export function tempClear() {
  sessionStorage.removeItem(TEMP_SAVE_KEY)
}