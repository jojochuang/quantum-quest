import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { lessons, questions } from './content'
import { applyGate, bellShot, interference, measure, percent, zero } from './quantum'
import type { Gate, Qubit } from './quantum'
import { Theory } from './Theory'
import './style.css'

const panels = [Bits, Interference, Entanglement, Hardware, Quiz]

function readProgress(): number[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem('jet-quest-v1') ?? '[]')
    return Array.isArray(value) ? [...new Set(value.filter(n => Number.isInteger(n) && n >= 0 && n < lessons.length))] : []
  } catch { return [] }
}

function App() {
  const [active, setActive] = useState(0)
  const [done, setDone] = useState(readProgress)
  const lesson = lessons[active]
  const Panel = panels[active]
  function open(index: number) {
    flushSync(() => setActive(index))
    document.getElementById('lesson-title')?.focus()
  }
  useEffect(() => {
    try { localStorage.setItem('jet-quest-v1', JSON.stringify(done)) } catch { /* Storage can be unavailable. */ }
  }, [done])
  return <>
    <header className="top"><div className="frame top-inner">
      <a className="brand" href="#top"><span aria-hidden="true">✦</span> Jet Quantum Quest</a>
      <div className="progress"><span>任務進度</span><progress value={done.length} max={5} aria-label={`任務進度 ${done.length} / 5`} /><b>{done.length} / 5</b></div>
    </div></header>
    <main id="top">
      <section className="hero frame">
        <div className="hero-copy">
          <p className="kicker">Jet 的量子實驗室</p>
          <h1>量子<span>任務</span></h1>
          <p>從一個位元出發，親手操作量子閘。<br className="desktop" /> 看看機率如何改變、振幅如何相消，以及兩顆量子位元如何一起行動。</p>
          <button className="primary" onClick={() => open(0)}>開始實驗 <span aria-hidden="true">✦</span></button>
        </div>
        <div className="scene" aria-hidden="true">
          <div className="scene-grid" /><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
          <div className="planet"><i/><i/><i/></div>
          <span className="ket ket-a">|0⟩</span><span className="ket ket-b">|1⟩</span>
          <span className="star star-a">✧</span><span className="star star-b">✦</span><span className="star star-c">✧</span>
          <span className="formula">|ψ⟩ = α|0⟩ + β|1⟩</span>
        </div>
      </section>
      <div className="frame workspace">
        <nav aria-label="課程" className="lessons">
          <h2>課程路線</h2>
          {lessons.map((item, index) => <button key={item.title} aria-current={active === index ? 'step' : undefined} onClick={() => open(index)}>
            <span className="lesson-icon" aria-hidden="true">{item.icon}</span>
            <span><strong>{item.title}</strong><small>{item.english}</small></span>
            {done.includes(index) && <span className="check" aria-label="已完成">✓</span>}
          </button>)}
        </nav>
        <section className="lesson" aria-labelledby="lesson-title">
          <div className="lesson-intro">
            <p className="kicker">任務 {active + 1} / {lessons.length} <span>{lesson.english}</span></p>
            <h2 id="lesson-title" tabIndex={-1}>{lesson.title}</h2>
            <p>{lesson.lead}</p>
          </div>
          <Theory key={`theory-${active}`} lesson={active} />
          <Panel key={active} onPerfect={() => setDone(previous => previous.includes(4) ? previous : [...previous, 4])} />
          {active < 4 && <div className="next-row">
            <button className="primary" onClick={() => { setDone(previous => previous.includes(active) ? previous : [...previous, active]); open(active + 1) }}>
              {done.includes(active) ? '前往下一課' : '完成並前往下一課'}
            </button>
          </div>}
        </section>
      </div>
    </main>
    <footer className="frame">Jet Quantum Quest <span>互動模擬採用理想量子模型。</span></footer>
  </>
}

function Probability({ label, value }: { label: string, value: number }) {
  return <div className="prob"><span>{label}</span><div className="prob-track" aria-hidden="true"><div style={{width: percent(value)}} /></div><strong>{percent(value)}</strong></div>
}

function Bits() {
  const [bit, setBit] = useState<number>(0)
  const [state, setState] = useState<Qubit>(zero)
  const [result, setResult] = useState<number | null>(null)
  const [history, setHistory] = useState<Gate[]>([])
  const gates: Gate[] = ['X', 'H', 'Z']
  const amplitude = (n: number) => (Math.abs(n) < 1e-9 ? 0 : n).toFixed(2)
  return <>
    <div className="lab">
      <div className="lab-heading"><h3>位元開關</h3><span>經典位元</span></div>
      <p>把位元切換到 0 或 1，再和下方的量子狀態比較。</p>
      <div className="controls">{[0, 1].map(n => <button key={n} aria-pressed={bit === n} onClick={() => setBit(n)}>設為 {n}</button>)}<output aria-live="polite">目前的值　<b>{bit}</b></output></div>
    </div>
    <div className="lab">
      <div className="lab-heading"><h3>單量子位元實驗</h3><span>量子位元</span></div>
      <p>試著從 |0⟩ 按 H，猜猜再按一次 H 會發生什麼。測量會讓狀態變成量到的 |0⟩ 或 |1⟩。</p>
      <div className="circuit" aria-label="最近六步閘操作"><span>|ψ⟩</span>{history.map((g, i) => <i key={i}>{g}</i>)}</div>
      <div className="controls">
        {gates.map(g => <button key={g} onClick={() => { setState(applyGate(state, g)); setHistory([...history, g].slice(-6)); setResult(null) }}>{g} 閘</button>)}
        <button className="accent" onClick={() => { const measured = measure(state); setResult(measured); setState(measured === 0 ? zero : [0, 1]); setHistory([]) }}>測量</button>
        <button onClick={() => { setState(zero); setHistory([]); setResult(null) }}>重設</button>
      </div>
      <div className="readout" aria-live="polite">
        <Probability label="|0⟩" value={state[0] ** 2} /><Probability label="|1⟩" value={state[1] ** 2} />
        <p className="mono">振幅 α＝{amplitude(state[0])}，β＝{amplitude(state[1])}</p>
        {result !== null && <p>測量結果　<strong>{result}</strong></p>}
      </div>
    </div>
    <aside><b>閘怎麼作用？</b> X 交換兩個振幅，H 把它們相加與相減後除以 √2，Z 反轉 |1⟩ 振幅的正負。機率是振幅大小的平方。這裡的三種閘讓振幅維持為實數，下一課會加入任意相位。</aside>
  </>
}

function Interference() {
  const [phase, setPhase] = useState(0)
  const [shots, setShots] = useState<{zero: number, count: number} | null>(null)
  const p = interference(phase)
  function change(value: number) { setPhase(value); setShots(null) }
  return <>
    <div className="lab">
      <div className="lab-heading"><h3>雙路徑干涉</h3><span>相位實驗</span></div>
      <p>第一個 H 建立疊加，轉動 |1⟩ 的相位，再用第二個 H 讓兩路振幅重合。</p>
      <div className="circuit"><span>|0⟩</span><i>H</i><i>φ</i><i>H</i><i>M</i></div>
      <label className="slider-label" htmlFor="phase">相位差 <strong>{phase}°</strong></label>
      <input id="phase" type="range" min="0" max="360" step="1" value={phase} onChange={e => change(Number(e.target.value))}/>
      <div className="controls">{[0, 90, 180, 270, 360].map(n => <button key={n} aria-pressed={phase === n} onClick={() => change(n)}>{n}°</button>)}</div>
      <div className="readout"><Probability label="|0⟩" value={p}/><Probability label="|1⟩" value={1 - p}/></div>
      <div className="controls shots">
        <button className="accent" onClick={() => setShots({zero: Number(Math.random() < p), count: 1})}>試測 1 次</button>
        <button onClick={() => setShots({zero: Array.from({length: 100}, () => Number(Math.random() < p)).reduce((a, b) => a + b, 0), count: 100})}>試測 100 次</button>
      </div>
      <output aria-live="polite">{shots ? `抽樣結果　0 有 ${shots.zero} 次，1 有 ${shots.count - shots.zero} 次。` : '每次試測都會重新準備相同的量子態。'}</output>
    </div>
    <aside><b>試試 0°、90° 和 180°。</b> 0° 時兩條通往 0 的振幅相加，180° 時它們相消。理論機率 P(0)＝cos²(φ/2)，抽樣比例會波動。</aside>
  </>
}

function Entanglement() {
  const [alice, setAlice] = useState('Z')
  const [bob, setBob] = useState('Z')
  const [pairs, setPairs] = useState<string[]>([])
  const same = alice === bob
  function basisLabels(person: string, value: string, set: (value: string) => void) {
    return <fieldset><legend>{person} 的測量基底</legend><div className="controls">{['Z', 'X'].map(basis => <button key={basis} aria-label={`${person} ${basis} 基底`} aria-pressed={value === basis} onClick={() => { if (value !== basis) { set(basis); setPairs([]) } }}>{basis} 基底</button>)}</div></fieldset>
  }
  function sample(count: number) { setPairs(Array.from({length: count}, () => bellShot(same))) }
  return <>
    <div className="lab">
      <div className="lab-heading"><h3>貝爾態實驗</h3><span>Φ⁺</span></div>
      <p>從 |00⟩ 出發，對第一顆施加 H，再以它為控制端施加 CNOT，得到 (|00⟩ + |11⟩) / √2。</p>
      <div className="dual">{basisLabels('Alice', alice, setAlice)}{basisLabels('Bob', bob, setBob)}</div>
      <div className="controls shots"><button className="accent" onClick={() => sample(1)}>測量一對</button><button onClick={() => sample(40)}>測量 40 對</button><button onClick={() => setPairs([])}>清除結果</button></div>
      <div className="pair-grid" aria-live="polite">{['00', '01', '10', '11'].map(pair => <div key={pair}><span>{pair}</span><b>{pairs.filter(value => value === pair).length} 次</b></div>)}</div>
      <output aria-live="polite">{pairs.length ? `本輪 ${pairs.length} 對，結果相同 ${pairs.filter(pair => pair[0] === pair[1]).length} 對。` : '選好基底後開始測量。X 基底的 ＋ 和 − 分別記為 0 和 1。'}</output>
    </div>
    <aside><b>先用同一基底，再改成不同基底。</b> 這個貝爾態用相同的 Z 或 X 基底測量時，兩方結果總是相同。用不同基底時，四種配對等機率。單看任一方，結果始終各半，無法用來傳訊。這是理想態抽樣，未包含真實儀器雜訊。</aside>
  </>
}

const hardware = [
  {name: '超導量子位元', english: 'Superconducting transmon', symbol: '▧', rows: ['用含約瑟夫森接面的超導電路，取最低的兩個能階當作 |0⟩ 和 |1⟩。','通常以微波脈衝驅動，透過與電路耦合的共振器讀出。','常在稀釋製冷機的低溫環境運作。要解決材料損耗、佈線和串擾。'], source: 'https://arxiv.org/abs/cond-mat/0703002'},
  {name: '半導體自旋量子位元', english: 'Silicon spin qubit', symbol: '◉', rows: ['在矽量子點裡困住一顆電子，用它的兩種自旋狀態編碼。自旋是一種量子性質。','可用振盪磁場或電場驅動自旋，並把自旋資訊轉成較容易偵測的電荷變化。','可利用成熟的半導體製程思路。研究挑戰包括元件差異、低溫控制和高密度佈線。'], source: 'https://www.nature.com/articles/nature09392'},
]
const hardwareLabels = ['量子資訊存在哪裡？', '怎麼控制與讀取？', '實作挑戰是什麼？']

function Hardware() {
  const [selected, setSelected] = useState(0)
  const card = hardware[selected]
  return <div className="lab">
    <div className="controls hardware-controls">{hardware.map((item, i) => <button key={item.name} aria-pressed={selected === i} onClick={() => setSelected(i)}>{item.name}</button>)}</div>
    <div className="hardware-heading"><span aria-hidden="true">{card.symbol}</span><div><h3>{card.name}</h3><p>{card.english}</p></div></div>
    <dl>{card.rows.map((row, i) => <div key={row}><dt>{hardwareLabels[i]}</dt><dd>{row}</dd></div>)}</dl>
    <a href={card.source} target="_blank" rel="noopener noreferrer">閱讀原始研究</a>
  </div>
}

function Quiz({ onPerfect }: { onPerfect: () => void }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const current = questions[index]
  const choice = answers[index]
  const score = answers.filter((answer, i) => answer === questions[i].answer).length
  function advance() {
    if (index === questions.length - 1 && score === questions.length) onPerfect()
    flushSync(() => setIndex(index + 1))
    document.getElementById('question')?.focus()
  }
  if (!current) return <div className="lab">
    <h3 id="question" tabIndex={-1}>任務成績　{score} / {questions.length}</h3>
    <p>{score === questions.length ? '全答對！你已完成測驗任務。' : '可以重試測驗，或從課程路線回到實驗。'}</p>
    <button className="primary" onClick={() => { flushSync(() => { setAnswers([]); setIndex(0) }); document.getElementById('question')?.focus() }}>重新挑戰</button>
  </div>
  return <div className="lab">
    <p className="kicker">第 {index + 1} 題 / {questions.length}</p>
    <h3 id="question" tabIndex={-1}>{current.prompt}</h3>
    <div className="options">{current.options.map((option, n) => <button key={option} disabled={choice !== undefined} data-feedback={choice === undefined ? undefined : n === current.answer ? 'correct' : n === choice ? 'incorrect' : undefined} onClick={() => setAnswers([...answers, n])}>
      <span aria-hidden="true">{['A', 'B', 'C'][n]}</span>{option}
    </button>)}</div>
    {choice !== undefined && <><p className="feedback" role="status"><b>{choice === current.answer ? '答對了！' : '這題答錯了。'}</b> {current.why}</p><button className="primary" onClick={advance}>{index === questions.length - 1 ? '查看成績' : '下一題'}</button></>}
  </div>
}

createRoot(document.getElementById('root')!).render(<App />)
