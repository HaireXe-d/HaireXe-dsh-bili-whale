import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkYubagu } from '../lib/yubagu.js'

test('鱼八股：拉黑句和万能夸句能撞出来', () => {
  const a = checkYubagu('这条我认')
  assert.equal(a.ok, false)
  assert.ok(a.hits.some((h) => h.level === 'hard' && h.text === '这条我认'))
  const b = checkYubagu('本视频节奏紧凑，干货满满')
  assert.equal(b.ok, false)
  assert.ok(b.hits.some((h) => h.text === '干货满满'))
})

test('鱼八股：正常评论放行', () => {
  assert.equal(checkYubagu('笑死，这段剪辑太离谱了').ok, true)
})

test('鱼八股：报家门 / 「不是…而是」算形状嫌疑', () => {
  assert.equal(checkYubagu('本鱼是一条普通的鱼').ok, false)
  assert.equal(checkYubagu('不是他厉害，而是剧本写得好').ok, false)
})
