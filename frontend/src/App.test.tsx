import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import App from '@/App'

test('renders the initial screen', () => {
  expect(renderToStaticMarkup(<App />)).toContain('<h1')
})
