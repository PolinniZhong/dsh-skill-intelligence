import test from 'node:test'
import assert from 'node:assert/strict'

import {
  buildInstalledUsageIndex,
  buildInstalledView,
  INSTALLED_RECENT_ORDERING_RULE,
} from '../src/core/installed-view.mjs'

const snapshot = (skills) => ({
  status: 'complete',
  complete: true,
  observedAt: 1_700_000_000_000,
  skills,
})

const skill = (name) => ({
  name,
  description: `${name} description`,
  provider: 'filesystem',
  invocation: { modelInvocable: true, userInvocable: true },
})

test('v1.6 the usage index counts only loaded events, across receipts, and keeps the latest time', () => {
  const receipts = [
    {
      sessionId: 's1',
      traceEvents: [
        { status: 'loaded', skillName: 'a', requestedAt: 100, resolvedAt: 120 },
        { status: 'loaded', skillName: 'a', requestedAt: 200 },
        { status: 'requested', skillName: 'a', requestedAt: 300 },
        { status: 'unresolved', skillName: 'a', requestedAt: 400 },
        { status: 'loaded', skillName: 'b', requestedAt: 50 },
      ],
    },
    {
      sessionId: 's2',
      traceEvents: [
        { status: 'loaded', skillName: 'a', requestedAt: 90 },
        { status: 'loaded', skillName: '  ', requestedAt: 1 },
      ],
    },
  ]
  const index = buildInstalledUsageIndex(receipts)
  assert.equal(index.receiptCount, 2)
  assert.deepEqual(index.byName.a, { loadCount: 3, lastLoadedAt: 200 })
  assert.deepEqual(index.byName.b, { loadCount: 1, lastLoadedAt: 50 })
  assert.equal(index.firstLoadedAt, 50)
  assert.equal(index.lastLoadedAt, 200)
  // 汇总只带名字、次数、时间 —— 会话标识不进这个结构。
  assert.equal(JSON.stringify(index).includes('sessionId'), false)
})

test('v1.6 usage is projected only when the host supplies it, and bogus values are not made up', () => {
  const plain = buildInstalledView({ catalogSnapshot: snapshot([skill('a')]), lineageByName: {} })
  assert.equal('usage' in plain.skills[0], false, 'without a usage index the skill shape is unchanged')

  const zero = buildInstalledView({
    catalogSnapshot: snapshot([skill('a')]),
    lineageByName: {},
    usageByName: { a: { loadCount: 0, lastLoadedAt: null } },
  })
  assert.deepEqual(zero.skills[0].usage, { loadCount: 0, lastLoadedAt: null })
  assert.equal(zero.ordering.usageKnown, 0)
  assert.equal(zero.ordering.usageUnknown, 1)

  const bogus = buildInstalledView({
    catalogSnapshot: snapshot([skill('a')]),
    lineageByName: {},
    usageByName: { a: { loadCount: -3, lastLoadedAt: 'yesterday' } },
  })
  assert.deepEqual(bogus.skills[0].usage, { loadCount: 0, lastLoadedAt: null },
    'a malformed usage record is a zero record, never a fabricated count or date')
})

test('v1.6 recent-load sort: most recent first, never-loaded last, rest by add time', () => {
  const view = buildInstalledView({
    catalogSnapshot: snapshot([skill('a'), skill('b'), skill('c'), skill('d')]),
    addedAtByName: { a: 300, b: 200, c: 100, d: 400 },
    lineageByName: {},
    usageByName: {
      a: { loadCount: 1, lastLoadedAt: 100 },
      b: { loadCount: 0, lastLoadedAt: null },
      c: { loadCount: 5, lastLoadedAt: 200 },
    },
    sort: 'recent',
  })
  assert.deepEqual(view.skills.map((entry) => entry.name), ['c', 'a', 'd', 'b'],
    'c/a by last load, then d/b (no load record) by add time, never alphabetical')
  assert.equal(view.ordering.mode, 'recent')
  assert.equal(view.ordering.rule, INSTALLED_RECENT_ORDERING_RULE)
  assert.equal(view.ordering.usageKnown, 2)
  assert.equal(view.ordering.usageUnknown, 2)
  assert.equal(view.ordering.addedAtKnown, 4)

  // 默认（不传 sort）仍然是按加入本机 —— v0.9.2 的默认没有被这一次改掉。
  const added = buildInstalledView({
    catalogSnapshot: snapshot([skill('a'), skill('b'), skill('c'), skill('d')]),
    addedAtByName: { a: 300, b: 200, c: 100, d: 400 },
    lineageByName: {},
    usageByName: { c: { loadCount: 5, lastLoadedAt: 200 } },
  })
  assert.equal(added.ordering.mode, 'added')
  assert.deepEqual(added.skills.map((entry) => entry.name), ['d', 'a', 'b', 'c'])
})

test('v1.6 recent sort without a usage index falls back to the add-time order and says so', () => {
  const view = buildInstalledView({
    catalogSnapshot: snapshot([skill('a'), skill('b')]),
    addedAtByName: { a: 1, b: 2 },
    lineageByName: {},
    sort: 'recent',
  })
  assert.equal(view.ordering.mode, 'added')
  assert.deepEqual(view.skills.map((entry) => entry.name), ['b', 'a'])
})

test('v1.6 the usage counts describe the whole catalogue, not the current search', () => {
  const view = buildInstalledView({
    catalogSnapshot: snapshot([skill('a'), skill('b')]),
    lineageByName: {},
    usageByName: { a: { loadCount: 2, lastLoadedAt: 10 } },
    query: 'a',
  })
  assert.equal(view.skillCount, 1)
  assert.equal(view.ordering.usageKnown, 1)
  assert.equal(view.ordering.usageUnknown, 1)
})

test('v1.6 a usage record never carries a session id into the projection', () => {
  const view = buildInstalledView({
    catalogSnapshot: snapshot([skill('a')]),
    lineageByName: {},
    usageByName: { a: { loadCount: 1, lastLoadedAt: 10, sessionId: 'secret-session' } },
  })
  assert.equal(JSON.stringify(view).includes('secret-session'), false)
  assert.deepEqual(view.skills[0].usage, { loadCount: 1, lastLoadedAt: 10 })
})
