// Exercício 2.1 — Input Controlado (Guiado)
import { useState } from 'react'

function Saudacao() {
  const [nome, setNome] = useState('')

  return (
    <div style={{ padding: '24px' }}>
      <input
        value={nome}
        onChange={e => setNome(e.target.value)}
        placeholder="Escreve o teu nome..."
        style={{
          padding: '8px 12px',
          fontSize: '16px',
          border: '1px solid #ddd',
          borderRadius: '6px',
          width: '240px'
        }}
      />
      <p style={{ marginTop: '16px', fontSize: '20px' }}>
        {nome
          ? `Olá, ${nome}!`
          : 'Escreve o teu nome acima.'}
      </p>
    </div>
  )
}

export default Saudacao
