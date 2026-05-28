// Exercício 1.1 — Contador
import { useState } from 'react'

function Contador() {
  const [conta, setConta] = useState(0)

  return (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '48px', marginBottom: '16px' }}>
        {conta}
      </h2>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button onClick={() => setConta(conta + 1)}>+</button>
        <button onClick={() => setConta(conta - 1)}>−</button>
        <button onClick={() => setConta(0)}>Resetar</button>
      </div>
    </div>
  )
}

export default Contador
