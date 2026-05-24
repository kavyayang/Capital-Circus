import { useState, useCallback } from 'react'
import SigningCeremonyModal from './components/SigningCeremonyModal'
import './App.css'

function seededRandom(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 49297
  return x - Math.floor(x)
}

function generateQuarterEvents(quarter) {
  const r = (n) => Math.floor(seededRandom(quarter + n * 7) * 100)
  return {
    distortionBump: (r(1) - 35) / 100 * 18, // -6.3 to +11.7
    revenueBase: 800 + r(2) * 8,
    costBase: 500 + r(3) * 7,
  }
}

const INITIAL_TICKERS = [
  '🎪 欢迎来到资本马戏团！在这里，财报是一门行为艺术。',
  '📢 董事会提醒：本公司所有财务报表仅供娱乐，切勿用于实际投资决策。',
]

function makeTicker(quarter, oldDistortion, newDistortion) {
  const diff = newDistortion - oldDistortion
  const signMsg = `董事长已硬着头皮在第 ${quarter} 季度财报上签字。`
  if (diff > 8) return `${signMsg} 含水量飙升 ${Math.round(diff)} 个百分点，审计师表示情绪稳定。`
  if (diff < -5) return `${signMsg} 含水量意外下降，证监会发来贺电表示"不太习惯"。`
  if (newDistortion > 70) return `${signMsg} 财务部荣获"年度创意会计奖"提名。`
  return signMsg
}

export default function App() {
  const [game, setGame] = useState(() => ({
    quarter: 1,
    distortion: 35,
    cash: 3000,
    tickers: [...INITIAL_TICKERS],
  }))
  const [showModal, setShowModal] = useState(false)

  const advanceQuarter = useCallback(() => {
    setGame((prev) => {
      const events = generateQuarterEvents(prev.quarter)
      const rawDistortion = prev.distortion + events.distortionBump
      const newDistortion = Math.round(Math.max(5, Math.min(98, rawDistortion)))
      const revenue = events.revenueBase * (1 + newDistortion / 100)
      const cost = events.costBase
      const profit = Math.round(revenue - cost)
      const newCash = prev.cash + profit

      const newTicker = makeTicker(prev.quarter, prev.distortion, newDistortion)
      const tickers = [...prev.tickers, newTicker].slice(-15)

      return {
        quarter: prev.quarter + 1,
        distortion: newDistortion,
        cash: newCash,
        tickers,
      }
    })
    setShowModal(false)
  }, [])

  const handleAdvanceClick = () => setShowModal(true)
  const handleCancel = () => setShowModal(false)

  const distortionColor =
    game.distortion >= 70
      ? 'text-red-600'
      : game.distortion >= 40
        ? 'text-orange-500'
        : 'text-amber-500'

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* ===== HEADER / STATS ===== */}
      <header className="bg-white/80 border-b-4 border-red-800/30 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-black text-red-800 tracking-tight">
              🎪 A股生存指南：资本马戏团
            </h1>
            <p className="text-xs text-gray-400 font-mono mt-0.5">
              第 {game.quarter} 季度 · 现金 ¥{game.cash.toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-400 font-mono">🧮 财报含水量</div>
            <div className={`text-3xl font-black ${distortionColor} tabular-nums`}>
              {game.distortion}%
            </div>
          </div>
        </div>
      </header>

      {/* ===== MAIN ACTION ===== */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 gap-8">
        {/* Distortion meter */}
        <div className="w-full max-w-md">
          <div className="flex justify-between text-xs font-mono text-gray-400 mb-1">
            <span>清澈</span>
            <span>浑浊</span>
            <span>泥石流</span>
          </div>
          <div className="h-4 bg-gray-200 rounded-full overflow-hidden border border-gray-300">
            <div
              className="h-full transition-all duration-700 rounded-full"
              style={{
                width: `${game.distortion}%`,
                background:
                  game.distortion >= 70
                    ? 'linear-gradient(90deg, #ef4444, #dc2626)'
                    : game.distortion >= 40
                      ? 'linear-gradient(90deg, #f59e0b, #f97316)'
                      : 'linear-gradient(90deg, #eab308, #fbbf24)',
              }}
            />
          </div>
        </div>

        {/* The advance button */}
        <button
          onClick={handleAdvanceClick}
          className="bg-red-700 hover:bg-red-800 active:bg-red-900 text-white font-black text-xl px-10 py-5 rounded-lg
                     border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)]
                     hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.8)]
                     active:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]
                     active:translate-x-[2px] active:translate-y-[2px]
                     transition-all duration-100 cursor-pointer"
        >
          🚀 推进到下个季度
        </button>

        <p className="text-xs text-gray-400 font-mono text-center max-w-xs">
          推进季度将触发财务结算，并生成新的财报数据。
          <br />
          请做好心理准备。
        </p>
      </main>

      {/* ===== SCROLLING TICKER ===== */}
      <footer className="bg-gray-900 text-amber-400 border-t-2 border-red-800 py-3 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap font-mono text-sm">
          {game.tickers.map((msg, i) => (
            <span key={i} className="mr-16 inline-block">
              {msg}
            </span>
          ))}
        </div>
      </footer>

      {/* ===== SIGNING CEREMONY MODAL ===== */}
      {showModal && (
        <SigningCeremonyModal
          quarter={game.quarter}
          distortion={game.distortion}
          onConfirm={advanceQuarter}
          onCancel={handleCancel}
        />
      )}
    </div>
  )
}
