import { expect, test } from 'bun:test'
import * as entry from './opencode.mjs'
import { OpenDesignCNAuthPlugin } from './opencode.mjs'

test('the package exports only the China plugin and registers its provider id', async () => {
  expect(Object.keys(entry)).toEqual(['OpenDesignCNAuthPlugin'])
  const hooks = await OpenDesignCNAuthPlugin({})
  const cfg = { provider: {} }
  await hooks.config(cfg)
  expect(Object.keys(cfg.provider)).toEqual(['opendesign-cn'])
  expect(cfg.provider['opendesign-cn'].name).toBe('Open Design 中国站')
  expect(cfg.provider['opendesign-cn'].api).toBe('https://api.opendesign.cn/v1')
  const models = cfg.provider['opendesign-cn'].models
  expect(models['deepseek-v4.1-flash'].name).toBeTruthy()
  expect(models['seedream-5.5']).toBeTruthy()
  expect(models['doubao-seedance-2-6-261215']).toBeTruthy()
  expect(Array.isArray(hooks.auth.methods)).toBe(true)
  expect(hooks.auth.methods.length).toBe(3)
})
