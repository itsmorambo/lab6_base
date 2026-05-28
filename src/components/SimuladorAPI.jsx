// Exercício 5.1 — Estados de Carregamento (Guiado)
import { useState } from 'react'

const dadosFicticios = [
  { id: 1, titulo: 'Produto A', preco: 12.50 },
  { id: 2, titulo: 'Produto B', preco: 8.90 },
  { id: 3, titulo: 'Produto C', preco: 34.00 }
]

function SimuladorAPI() {
  const [dados, setDados]         = useState(null)
  const [aCarregar, setACarregar] = useState(false)
  const [erro, setErro]           = useState('')

  function simularSucesso() {
    setACarregar(true); setErro(''); setDados(null)
    setTimeout(() => { setDados(dadosFicticios); setACarregar(false) }, 1500)
  }

  function simularErro() {
    setACarregar(true); setErro(''); setDados(null)
    setTimeout(() => { setErro('Não foi possível carregar os dados.'); setACarregar(false) }, 1500)
  }

  function simularVazio() {
    setACarregar(true); setErro(''); setDados(null)
    setTimeout(() => { setDados([]); setACarregar(false) }, 1500)
  }

  return (
    <div style={{ padding: '24px' }}>
      <h2 style={{ marginBottom: '14px' }}>Simulador de API</h2>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <button onClick={simularSucesso}>Carregar dados</button>
        <button onClick={simularErro}>Simular erro</button>
        <button onClick={simularVazio}>Simular vazio</button>
      </div>

      {aCarregar && <p>⏳ A carregar...</p>}
      {erro && <p style={{ color: '#e53e3e' }}>❌ {erro}</p>}
      {!aCarregar && dados && dados.length === 0 && (
        <p style={{ color: '#aaa' }}>Sem produtos disponíveis.</p>
      )}
      {dados && dados.length > 0 && (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {dados.map(item => (
            <li key={item.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '8px 0',
              borderBottom: '1px solid #eee',
              fontSize: '14px'
            }}>
              <span>{item.titulo}</span>
              <span style={{ color: '#888' }}>{item.preco}€</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default SimuladorAPI
