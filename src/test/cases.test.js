import { describe, expect, it } from 'vitest'
import { worlds, allCases } from '../data/worlds'
import { badges } from '../data/badges'
import { evaluationQuestions } from '../data/evaluationQuestions'
import { glossaryTerms } from '../data/glossary'

const VALID_CHALLENGE_TYPES = new Set([
  'password',
  'privacy',
  'checklist',
  'classify',
  'permissions',
  'reply',
  'order',
])

const VALID_VISUAL_TYPES = new Set([
  'chat',
  'social',
  'gamechat',
  'alert',
  'gameprofile',
  'wifi',
  'permission',
  'news',
  'privacy',
])

function validHotspotIds(visual) {
  const { type, props } = visual
  switch (type) {
    case 'chat': {
      const ids = props.messages.map((_, i) => `m${i}`)
      if (props.banner || props.unknown) ids.push('banner')
      return new Set(ids)
    }
    case 'social': {
      const ids = ['author', 'post', 'likes', ...props.comments.map((_, i) => `c${i}`)]
      if (props.post.note) ids.push('note')
      if (props.post.image) ids.push('image')
      return new Set(ids)
    }
    case 'gamechat':
      return new Set(props.lines.map((_, i) => `l${i}`))
    case 'alert': {
      const ids = ['title', ...props.details.map((_, i) => `d${i}`)]
      if (props.note) ids.push('note')
      return new Set(ids)
    }
    case 'gameprofile': {
      const ids = props.fields.map((_, i) => `f${i}`)
      if (props.visibility) ids.push('visibility')
      return new Set(ids)
    }
    case 'wifi':
      return new Set(props.networks.map((_, i) => `n${i}`))
    case 'permission':
      return new Set(['url', 'app', ...props.permissions.map((_, i) => `p${i}`)])
    case 'news': {
      const ids = ['source', 'headline', 'body']
      if (props.date) ids.push('date')
      if (props.shareNote) ids.push('note')
      return new Set(ids)
    }
    case 'privacy': {
      const ids = props.items.map((_, i) => `p${i}`)
      if (props.note) ids.push('note')
      return new Set(ids)
    }
    default:
      return new Set()
  }
}

describe('Integritas data kasus dan materi DigiQuest', () => {
  it('memiliki 3 dunia dan total 30 kasus dengan ID unik', () => {
    expect(worlds).toHaveLength(3)
    expect(allCases).toHaveLength(30)
    const ids = new Set(allCases.map((c) => c.id))
    expect(ids.size).toBe(30)
  })

  it('setiap kasus memiliki visual, investigate, opsi, kunci jawaban, dan lesson yang valid', () => {
    for (const c of allCases) {
      expect([1, 2, 3]).toContain(c.difficulty)
      expect(c.xp).toBeGreaterThan(0)
      expect(VALID_VISUAL_TYPES.has(c.visual?.type)).toBe(true)
      expect(c.options?.length).toBeGreaterThanOrEqual(3)
      expect(c.options.some((o) => o.id === c.correctOptionId)).toBe(true)
      expect(c.lesson).toBeTruthy()
      expect(c.explanation).toBeTruthy()

      const hotspots = validHotspotIds(c.visual)
      const dangerKeys = Object.keys(c.investigate?.danger ?? {})
      expect(dangerKeys.length).toBeGreaterThan(0)
      for (const k of dangerKeys) {
        expect(hotspots.has(k)).toBe(true)
      }
      for (const k of Object.keys(c.investigate?.ok ?? {})) {
        expect(hotspots.has(k)).toBe(true)
      }

      if (c.challenge) {
        expect(VALID_CHALLENGE_TYPES.has(c.challenge.type)).toBe(true)
      }
    }
  })

  it('semua badge memiliki ID unik dan fungsi check bekerja', () => {
    const ids = new Set(badges.map((b) => b.id))
    expect(ids.size).toBe(badges.length)
    for (const b of badges) {
      expect(typeof b.check({ xp: 0, completed: {}, badges: [], preTest: null, postTest: null })).toBe('boolean')
    }
  })

  it('soal evaluasi dan kamus mini terisi lengkap dan valid', () => {
    expect(evaluationQuestions).toHaveLength(9)
    for (const q of evaluationQuestions) {
      expect(q.options.some((o) => o.id === q.correctId)).toBe(true)
    }
    expect(glossaryTerms.length).toBeGreaterThanOrEqual(10)
  })
})
