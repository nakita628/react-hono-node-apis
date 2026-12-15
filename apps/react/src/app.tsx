import { useState } from 'react'

import { useHono1 } from './hooks/hono1'
import { useHono2 } from './hooks/hono2'

/**
 * Fetches http://localhost:3001/hono1 and http://localhost:3002/hono2 through the generated query
 * hooks once the buttons are pressed.
 */
export function App() {
  const [enabled1, setEnabled1] = useState(false)
  const [enabled2, setEnabled2] = useState(false)
  const { data: data1 } = useHono1({ query: { enabled: enabled1 } })
  const { data: data2 } = useHono2({ query: { enabled: enabled2 } })
  return (
    <main>
      <h1>Hono🔥 React</h1>
      <section>
        <button type="button" onClick={() => setEnabled1(true)}>
          Get Message from hono1
        </button>
        <h2>{data1?.message}</h2>
      </section>
      <section>
        <button type="button" onClick={() => setEnabled2(true)}>
          Get Message from hono2
        </button>
        <h2>{data2?.message}</h2>
      </section>
    </main>
  )
}
