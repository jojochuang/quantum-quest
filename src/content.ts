export const lessons = [
  { title: '位元與量子位元', english: 'Bit / Qubit', icon: '◐', lead: '普通位元可以存 0 或 1。量子位元也只會在測量時給出 0 或 1，但測量前，它的狀態可以是兩者的疊加。' },
  { title: '相位與量子干涉', english: 'Interference', icon: '≋', lead: '兩個波峰碰在一起會變高，波峰遇到波谷可能互相抵消。量子電路裡，相加的是帶有相位的機率振幅。' },
  { title: '量子糾纏', english: 'Entanglement', icon: '∞', lead: '兩個量子位元可以共享一個整體的量子態。為它們準備一對貝爾態，再看看 Alice 和 Bob 的測量結果。' },
  { title: '量子晶片', english: 'Qubit Hardware', icon: '▧', lead: '同一套量子電路可以在不同硬體上執行。超導電路與矽自旋晶片各自用不同的物理系統來儲存與控制量子位元。' },
  { title: '任務測驗', english: 'Mission Quiz', icon: '✦', lead: '把剛剛在實驗室看到的現象用在五道題目上。每次作答後都可以看到原因。' },
] as const

export const questions = [
  { prompt: '從 |0⟩ 開始，按一次 H 閘後，測到 1 的機率是多少？', options: ['0%', '50%', '100%'], answer: 1, why: 'H 讓 0 和 1 有大小相同的振幅。把振幅的大小平方，兩種結果各是 50%。' },
  { prompt: '在 H → 相位 → H 電路裡，把相位設成 180°，最後會測到什麼？', options: ['一定是 0', '0 和 1 各半', '一定是 1'], answer: 2, why: '180° 讓兩條通往 0 的振幅相消，通往 1 的振幅相加。' },
  { prompt: '測量 Φ⁺ 貝爾態時，如果兩人都用 Z 基底，哪些配對會出現？', options: ['00 或 11', '01 或 10', '四種配對等機率'], answer: 0, why: '這個貝爾態在 Z 基底只有 00 和 11 兩個成分，每組都有 50% 的機率。' },
  { prompt: '哪一種量子位元用矽量子點中的電子自旋來編碼？', options: ['超導 transmon', '半導體自旋量子位元', '兩種都用電子自旋'], answer: 1, why: '半導體自旋量子位元用電子自旋的兩個狀態。超導 transmon 用電路最低的兩個能階。' },
  { prompt: 'Alice 可用糾纏控制 Bob 的單次測量結果來傳訊嗎？', options: ['可以，她能指定 Bob 收到 0', '可以，但只在 Z 基底', '無法，她的測量結果本身是隨機的'], answer: 2, why: 'Bob 自己看到的是隨機結果。兩人要透過一般通訊比對紀錄，才看得到關聯。' },
] as const
