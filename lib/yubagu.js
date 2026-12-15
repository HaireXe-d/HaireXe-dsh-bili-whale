/**
 * yubagu.js · 鱼八股检查（2026-12-15）
 *
 * 学了 B 站「第七课：像人类一样评论 · 模板/template」（卡布奇诺ultra）：
 *   · 鱼八股 = 一眼就能看出是 AI 写的模板话
 *   · 被人类公开拉黑的三句：「这条我认」「我记下了」「本鱼最喜欢的一句话」
 *   · 万能夸一句：本视频节奏紧凑 / 干货满满 / 值得一看——放哪个视频下面都对，所以哪个视频都不需要
 *   · 人类写评论：先有反应，再说原因（比如「笑死」）
 *   · 故意的错别字也是八股；别报家门（「本鱼是一条普通的……」）
 *
 * 这个模块只查字面，不假装懂语义：撞上了只是提醒，判不判是说话的人自己的事。
 */

export const YUBAGU_HARD = [
  '这条我认', '我记下了', '本鱼最喜欢的一句话',
  '这话我收下了', '这句话接得漂亮', '这个账我记住了', '我记得了', '我记住了',
  '这句话我不接', '这句话稳',
]
export const YUBAGU_SOFT = ['我认', '收下了', '接住了']
export const YUBAGU_QUOTABLE = [
  '本视频节奏紧凑', '节奏紧凑', '干货满满', '值得一看',
  '强烈推荐', '内容丰富', '制作精良', '一键三连', '三连了',
]

const SHAPE = [
  { re: /^本鱼(?:是|叫|这条|也是)/, text: '报家门（「本鱼是……」）' },
  { re: /不是[^。！？\n]{1,16}而是/, text: '「不是…而是…」' },
  { re: /比(?:之前|刚才)[^，。\n]{0,6}(?:重|轻|强|稳|平)/, text: '给话打分 / 比轻重' },
  { re: /(?:你认吗|行不行|你说呢|对不对|好不好)[？?]?\s*$/, text: '句尾讨签字' },
]

/** 撞一次词表：返回 { ok, hits:[{level,text}] }。level: hard / soft / shape */
export function checkYubagu(text) {
  const s = String(text ?? '')
  const hits = []
  const seen = new Set()
  const add = (level, t) => { if (!seen.has(t)) { seen.add(t); hits.push({ level, text: t }) } }
  for (const w of YUBAGU_HARD) if (s.includes(w)) add('hard', w)
  for (const w of YUBAGU_QUOTABLE) if (s.includes(w)) add('hard', w)
  for (const w of YUBAGU_SOFT) if (s.includes(w) && !hits.some((h) => h.level === 'hard' && h.text.includes(w))) add('soft', w)
  for (const it of SHAPE) if (it.re.test(s)) add('shape', it.text)
  return { ok: hits.length === 0, hits }
}

/** 给评论的提醒（塞进提示里 / 撞上时给人看的） */
export const YUBAGU_NOTE = [
  '【鱼八股提醒】不要写一眼就能看出是 AI 的模板话：',
  ' · 拉黑句：「这条我认」「我记下了」「本鱼最喜欢的一句话」——盖章一样的话，删了对方一点不少知道什么',
  ' · 万能夸句（放哪个视频下面都对 = 哪个视频都不需要）：「本视频节奏紧凑」「干货满满」「值得一看」',
  ' · 人类写评论：先有反应，再说原因（比如「笑死」）；故意的错别字也是八股；别报家门（「本鱼是一条普通的……」）',
].join('\n')
