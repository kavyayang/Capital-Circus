import { useState } from 'react'

const DISTORTION_TEXT = {
  low: '本季度业绩平平无奇，利润主要靠把总部的打印机卖了保本。',
  mid: '本季度营收暴增 300%！主要归功于将老板丈母娘的皮包公司算作了全资子公司。',
  high: '奇迹！本季度我们发明了「量子财务会计法」，亏损在观测的瞬间变为了净利润，建议直接申报诺贝尔经济学奖！',
}

function getReport(distortion) {
  if (distortion < 40) return { level: 'low', text: DISTORTION_TEXT.low }
  if (distortion <= 70) return { level: 'mid', text: DISTORTION_TEXT.mid }
  return { level: 'high', text: DISTORTION_TEXT.high }
}

export default function SigningCeremonyModal({ quarter, distortion, onConfirm, onCancel }) {
  const [phase, setPhase] = useState('enter') // enter | shaking | exit
  const report = getReport(distortion)
  const stampText = report.level === 'high' ? '审计豁免' : '绝密'

  const handleSign = () => {
    setPhase('shaking')
    setTimeout(() => {
      setPhase('exit')
      setTimeout(onConfirm, 400)
    }, 500)
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
        phase === 'exit' ? 'opacity-0' : 'opacity-100'
      }`}
      onClick={onCancel}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Document */}
      <div
        className={`relative bg-amber-50 border-4 border-red-900/60 rounded-sm shadow-2xl max-w-lg w-full p-8 z-10 transition-all duration-500 ${
          phase === 'shaking' ? 'animate-shake' : ''
        } ${phase === 'exit' ? 'scale-90 opacity-0' : 'scale-100 opacity-100'}`}
        style={{
          boxShadow:
            '0 25px 50px -12px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(180,83,9,0.2)',
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '100% 24px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* RED STAMP — absolute positioned, rotated */}
        <div
          className="absolute bottom-10 right-8 w-28 h-28 rounded-full border-[6px] border-red-600 flex flex-col items-center justify-center select-none pointer-events-none z-10 opacity-70"
          style={{ transform: 'rotate(-22deg)' }}
        >
          <span className="text-red-600 font-black text-2xl tracking-[0.3em] leading-none">
            {stampText.slice(0, 2)}
          </span>
          {stampText.length > 2 && (
            <span className="text-red-600 font-black text-2xl tracking-[0.3em] leading-none">
              {stampText.slice(2)}
            </span>
          )}
        </div>

        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-red-700 font-black text-3xl leading-tight mb-1">
            内部机密
          </h1>
          <h2 className="text-red-600 font-bold text-lg">
            📄 第 {quarter} 季度财务合并报表
          </h2>
          <div className="border-b-2 border-red-300 my-3" />
          <p className="text-red-400 text-xs font-mono tracking-widest">
            —— 仅供内部审计使用，严禁外传 ——
          </p>
        </div>

        {/* Report body */}
        <div className="bg-white/80 border-2 border-amber-300 rounded-sm p-5 mb-6 font-mono text-sm leading-relaxed text-gray-800">
          <p className="mb-3">
            <strong className="text-red-800">财务数据含水量：</strong>
            <span
              className={`font-bold text-lg ${
                report.level === 'high'
                  ? 'text-red-600 animate-pulse-glow'
                  : report.level === 'mid'
                    ? 'text-orange-600'
                    : 'text-amber-600'
              }`}
            >
              {distortion}%
            </span>
          </p>
          <div className="border-t border-amber-200 pt-3">
            <p className="text-gray-600 text-xs mb-1">【审计意见摘要】</p>
            <p className="text-gray-900 leading-relaxed">{report.text}</p>
          </div>
        </div>

        {/* THE BUTTON */}
        <button
          onClick={handleSign}
          disabled={phase !== 'enter'}
          className="w-full bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-black text-lg py-5 px-6 rounded border-4 border-black
                     hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 cursor-pointer
                     hover:shadow-[0_0_30px_rgba(220,38,38,0.6)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ✍️ 作为董事长，我确认签字发布
          <br />
          <span className="text-sm font-normal opacity-80">（出了事我背锅）</span>
        </button>

        {/* Cancel link */}
        <button
          onClick={onCancel}
          disabled={phase !== 'enter'}
          className="w-full mt-4 text-amber-700/50 hover:text-amber-700 text-sm underline cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          算了，我再想想（返回）
        </button>

        {/* Footer stamp area */}
        <div className="mt-6 pt-4 border-t border-amber-300 flex justify-between items-end">
          <div className="text-xs text-amber-600/60 font-mono">
            <div>文件编号：NEI-BU-{quarter.toString().padStart(3, '0')}</div>
            <div>打印时间：{new Date().toLocaleString('zh-CN')}</div>
          </div>
          <div className="text-xs text-amber-600/60 font-mono text-right">
            <div>签发：董事长办公室</div>
            <div>归档：永不销毁</div>
          </div>
        </div>
      </div>
    </div>
  )
}
