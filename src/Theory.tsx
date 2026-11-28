import { useState } from 'react'
import { percent } from './quantum'

function StateExplorer() {
  const [angle, setAngle] = useState(45)
  const radians = angle * Math.PI / 180
  const alpha = Math.cos(radians)
  const beta = Math.sin(radians)
  return <div className="theory-explorer">
    <h4>用角度探索振幅</h4>
    <p>想像一支長度為 1 的箭頭。它在兩個軸上的投影分別是 α 和 β。這個模型只展示非負的實數振幅。</p>
    <div className="theory-demo">
      <div className="vector-plot" aria-hidden="true">
        <span className="vector-alpha">α</span><span className="vector-beta">β</span>
        <span className="state-vector" style={{transform: `rotate(-${angle}deg)`}} />
      </div>
      <div>
        <label className="slider-label" htmlFor="vector-angle">向量角度 <strong>{angle}°</strong></label>
        <input id="vector-angle" type="range" min="0" max="90" step="1" value={angle} onChange={event => setAngle(Number(event.target.value))} />
        <div className="controls">{[0, 45, 90].map(value => <button key={value} aria-pressed={angle === value} onClick={() => setAngle(value)}>{value}°</button>)}</div>
        <output className="theory-result" aria-live="polite">
          <span>振幅 α＝{alpha.toFixed(3)}，β＝{beta.toFixed(3)}</span>
          <span>測得 0：<b>{percent(alpha ** 2)}</b>，測得 1：<b>{percent(beta ** 2)}</b></span>
        </output>
      </div>
    </div>
  </div>
}

function QubitTheory() {
  return <>
    <h4>這條公式怎麼讀？</h4>
    <p className="equation">|ψ⟩ = α|0⟩ + β|1⟩</p>
    <p>「ψ（psi）的量子態，由基底狀態 0 和 1 疊加而成，振幅分別是 α（alpha）和 β（beta）。」這種寫法叫狄拉克符號（Dirac notation），像 |ψ⟩ 這樣的符號讀作 <i>ket</i>。</p>
    <dl className="symbols">
      <div><dt>|ψ⟩</dt><dd>整個量子位元的狀態。</dd></div>
      <div><dt>|0⟩、|1⟩</dt><dd>兩個基底狀態。可以把它們想成向量的兩個座標軸。</dd></div>
      <div><dt>α、β</dt><dd>各基底狀態的機率振幅。振幅可以是負數或複數。</dd></div>
      <div><dt>＋</dt><dd>將兩項線性疊加。用向量表示時，|0⟩ 對應 (1, 0)，|1⟩ 對應 (0, 1)，所以 |ψ⟩ 的座標是 (α, β)。</dd></div>
    </dl>
    <h4>怎麼算出測量機率？</h4>
    <p>用 0／1 基底測量時，玻恩法則（Born rule）告訴我們，把對應振幅的大小平方，就得到各結果的機率。兩個機率加起來是 100%。</p>
    <p className="equation">P(0) = |α|²，P(1) = |β|²<br />|α|² + |β|² = 1</p>
    <p>例如 α＝0.6、β＝0.8，測得 0 的機率是 0.6²＝36%，測得 1 的機率是 0.8²＝64%。兩個振幅都是 1／√2 時，兩種結果各有 50% 機率。</p>
    <StateExplorer />
  </>
}

function PhaseTheory() {
  return <>
    <h4>測量機率相同，量子態也一樣嗎？</h4>
    <p className="equation">|+⟩ = (|0⟩ + |1⟩) / √2<br />|−⟩ = (|0⟩ − |1⟩) / √2</p>
    <p>直接用 0／1 基底測量，這兩個狀態都各有一半機率得到 0 或 1。但第二項的振幅符號不同，相對相位差了 180°。</p>
    <p>H 閘（Hadamard gate）把兩個振幅相加與相減，再各除以 √2，形成新的振幅。對 |+⟩ 按 H，通往 0 的振幅相加，通往 1 的振幅相消，結果是 |0⟩。對 |−⟩ 按 H，則得到 |1⟩。</p>
    <p>量子閘可以用矩陣表示，設計量子電路時，可以利用這種振幅的增強和抵消改變測量結果的機率。在下方實驗把相位設成 0° 或 180°，就能看到這兩個結果。</p>
  </>
}

function BellTheory() {
  return <>
    <h4>兩顆量子位元如何共享一個狀態？</h4>
    <p>兩顆量子位元的基底有四個：|00⟩、|01⟩、|10⟩ 和 |11⟩。第一個數字是 Alice 的測量結果，第二個是 Bob 的。</p>
    <p className="equation">|Φ⁺⟩ = (|00⟩ + |11⟩) / √2</p>
    <p>這是一種貝爾態。整體的振幅只出現在 |00⟩ 和 |11⟩，所以用 Z 基底測量時，兩人各自看見隨機的 0 或 1，但比對後會發現每一對的結果都相同。</p>
    <p>在下方把兩人都換成 X 基底（用 |+⟩ 和 |−⟩ 測量），這個貝爾態仍會給出相同的結果。單看其中一人的紀錄，結果還是各半。</p>
  </>
}

function HardwareTheory() {
  return <>
    <h4>公式裡的 |0⟩ 和 |1⟩，在晶片上是什麼？</h4>
    <p>要做出量子位元，先從一個物理系統裡選出兩個可控制、可區分的量子態，當作 |0⟩ 和 |1⟩。同一條狀態公式可以描述不同的硬體。</p>
    <p>超導 transmon 選的是電路最低的兩個能階。典型的矽電子自旋量子位元，選的是電子相對於磁場方向的兩個自旋狀態。兩種裝置都得能準備量子態、操控振幅與相位，再讀出測量結果。</p>
  </>
}

const chapters = [QubitTheory, PhaseTheory, BellTheory, HardwareTheory]

export function Theory({ lesson }: { lesson: number }) {
  const Chapter = chapters[lesson]
  if (!Chapter) return null
  return <details className="theory" open={lesson === 0}>
    <summary>基礎理論</summary>
    <div className="theory-body"><Chapter /></div>
  </details>
}
