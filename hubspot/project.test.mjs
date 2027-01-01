import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL(path, import.meta.url))
const json = path => JSON.parse(read(path))
const app = json('./src/app/app-hsmeta.json')
const mcp = json('./src/app/mcp-server/research-hsmeta.json')
const api = 'https://api.stockmarketagent.ai'

test('one user-level Marketplace app, no CRM scopes or local callbacks', () => {
  const project = json('./hsproject.json')
  assert.equal(project.platformVersion, '2027.03-beta')
  assert.equal(project.srcDir, 'src')
  assert.equal(app.type, 'app')
  assert.equal(app.config.isUserLevel, true)
  assert.equal(app.config.distribution, 'marketplace')
  assert.deepEqual(app.config.auth, {
    type: 'oauth', redirectUrls: [api + '/api/v1/hubspot/callback'],
    requiredScopes: ['oauth'], optionalScopes: [], conditionallyRequiredScopes: []
  })
  assert.deepEqual(read('./src' + app.config.logo).subarray(1, 4), Buffer.from('PNG'))
})

test('the hosted component is restricted to public stock and report reads', () => {
  assert.equal(mcp.type, 'mcp-server')
  assert.notEqual(mcp.uid, app.uid)
  assert.equal(mcp.config.name, app.config.name)
  assert.equal(mcp.config.enabled, true)
  assert.equal(mcp.config.mcpUrl, api + '/api/mcp')
  assert.match(mcp.config.mcpClientId, /^sma_cid_[a-zA-Z0-9_-]{24}$/)
  assert.deepEqual(mcp.config.requiredScopes, ['stocks:read', 'reports:read'])
  assert.doesNotMatch(JSON.stringify([app, mcp]), /secret|password|bearer |access_token/i)
  for (const url of [mcp.config.logoUrl, mcp.config.websiteUrl, mcp.config.privacyPolicyUrl,
    app.config.support.documentationUrl, app.config.support.supportUrl]) {
    assert.equal(new URL(url).origin, 'https://stockmarketagent.ai')
  }
})

test('public discovery advertises PKCE and refresh, and tools require authorization',
  { skip: process.env.CHECK_LIVE !== '1' }, async () => {
    const request = (path, options) => fetch(api + path, {
      ...options, redirect: 'error', signal: AbortSignal.timeout(15000)
    })
    const server = await (await request('/.well-known/oauth-authorization-server')).json()
    const resource = await (await request('/.well-known/oauth-protected-resource/api/mcp')).json()
    assert.equal(server.issuer, api)
    assert.equal(resource.resource, mcp.config.mcpUrl)
    assert.ok(resource.authorization_servers.includes(api))
    assert.ok(server.code_challenge_methods_supported.includes('S256'))
    assert.ok(server.grant_types_supported.includes('refresh_token'))
    for (const scope of mcp.config.requiredScopes) assert.ok(server.scopes_supported.includes(scope))
    const res = await request('/api/mcp', { method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }) })
    assert.equal(res.status, 401)
    assert.match(res.headers.get('www-authenticate'), /resource_metadata=/)
  })
