// Exercício 4.1 — useEffect (Guiado)
import { useState, useEffect } from 'react'

function DemoUseEffect() {
  const [conta, setConta] = useState(0)
  const [texto, setTexto] = useState('')

  // executa uma vez  quando o componente monta
  useEffect(() => {
    console.log('Componente montou')
  }, [])

  // executa sempre que 'conta' muda
  useEffect(() => {
    console.log('Conta mudou para:', conta)
  }, [conta])

  // executa sempre que 'texto' muda
  useEffect(() => {
    document.title = texto || 'Demo useEffect'
  }, [texto])

  return (
    <div style={{ padding: '24px' }}>
      <h2 style={{ marginBottom: '16px' }}>Demo useEffect</h2>
      <p style={{ color: '#888', fontSize: '13px', marginBottom: '16px' }}>
        Abre a consola (F12) para ver os logs
      </p>
      <button
        onClick={() => setConta(conta + 1)}
        style={{ padding: '8px 16px', marginBottom: '16px', display: 'block' }}
      >
        Incrementar: {conta}
      </button>
      <input
        value={texto}
        onChange={e => setTexto(e.target.value)}
        placeholder="Título do separador..."
        style={{ padding: '8px', width: '220px', border: '1px solid #ddd', borderRadius: '6px' }}
      />
      <p style={{ color: '#aaa', fontSize: '12px', marginTop: '6px' }}>
        O título do separador muda conforme escreves
      </p>
    </div>
  )
}

export default DemoUseEffect
