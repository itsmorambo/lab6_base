// Exercício 2.2 — Conversor de Texto
import { useState } from 'react'

function toTitulo(str) {
  return str
    .toLowerCase()
    .split(' ')
    .map(p => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ')
}

function ConversorTexto() {
  const [texto, setTexto] = useState('')

  return (
    <div style={{ padding: '24px', maxWidth: '480px' }}>
      <h2 style={{ marginBottom: '16px' }}>Conversor de Texto</h2>

      <textarea
        value={texto}
        onChange={e => setTexto(e.target.value)}
        placeholder="Escreve aqui o teu texto..."
        rows={5}
        style={{
          width: '100%',
          padding: '10px',
          fontSize: '15px',
          border: '1px solid #ddd',
          borderRadius: '6px',
          resize: 'vertical',
          marginBottom: '12px'
        }}
      />

      <p style={{ color: '#888', fontSize: '13px', marginBottom: '12px' }}>
        {texto.length} {texto.length === 1 ? 'caracter' : 'caracteres'}
      </p>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button onClick={() => setTexto(texto.toUpperCase())}>
          MAIÚSCULAS
        </button>
        <button onClick={() => setTexto(texto.toLowerCase())}>
          minúsculas
        </button>
        <button onClick={() => setTexto(toTitulo(texto))}>
          Título
        </button>
        <button
          onClick={() => setTexto('')}
          style={{ color: '#e53e3e' }}
        >
          Limpar
        </button>
      </div>
    </div>
  )
}

export default ConversorTexto
