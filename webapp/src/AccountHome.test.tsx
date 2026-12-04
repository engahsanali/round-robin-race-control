import { afterEach, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import AccountHome from './AccountHome'

afterEach(() => vi.unstubAllGlobals())

const props = {
  account: null, events: [], onRefresh: async () => {}, onOpen: () => {},
  onCreate: async () => {}, onSignOut: async () => {},
}

it('shows a deliberate verification button while keeping the email token out of the markup', () => {
  vi.stubGlobal('location', { search: '?verify=1', hash: '#token_hash=private-token' })
  const html = renderToStaticMarkup(<AccountHome {...props} />)
  expect(html).toContain('Verify your email')
  expect(html).toContain('Verify email')
  expect(html).not.toContain('private-token')
  expect(html).not.toContain('name="password"')
})

it('offers password reset without collecting the account email again', () => {
  vi.stubGlobal('location', { search: '?recover=1', hash: '#token_hash=private-token' })
  const html = renderToStaticMarkup(<AccountHome {...props} />)
  expect(html).toContain('Save new password')
  expect(html).toContain('autoComplete="new-password"')
  expect(html).not.toContain('private-token')
  expect(html).not.toContain('name="email"')
})

it('shows the tutorial video on the first signed-out sign-in screen', () => {
  vi.stubGlobal('location', { search: '', hash: '' })
  const html = renderToStaticMarkup(<AccountHome {...props} />)
  expect(html).toContain('Sign in')
  expect(html).toContain('Sign up')
  expect(html).toContain('https://www.youtube-nocookie.com/embed/CJTREkfDmkw')
  expect(html).toContain('loading="lazy"')
  expect(html).toContain('title="Round Robin Race Manager tutorial"')
  expect(html).toContain('https://www.youtube.com/watch?v=CJTREkfDmkw')
  expect(html).toContain('Watch on YouTube')
})