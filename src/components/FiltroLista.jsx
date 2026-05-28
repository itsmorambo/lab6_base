// Exercício 4.3 — Pesquisa com useEffect (Guiado)
import { useState, useEffect } from 'react'

const todasAsPalavras = [
  'abacate', 'banana', 'cereja', 'damasco', 'empadão',
  'figo', 'goiaba', 'hortelã', 'ananás', 'laranja',
  'manga', 'nectarina', 'pêra', 'uva', 'tomate'
]

function FiltroLista() {
  const [pesquisa, setPesquisa]     = useState('')
  const [resultados, setResultados] = useState(todasAsPalavras)

  useEffect(() => {
    const filtradas = todasAsPalavras.filter(p =>
      p.toLowerCase().includes(pesquisa.toLowerCase())
    )
    setResultados(filtradas)
  }, [pesquisa])

  return (
    <div style={{ padding: '24px', maxWidth: '280px' }}>
      <h2 style={{ marginBottom: '12px' }}>Filtro de Lista</h2>
      <input
        value={pesquisa}
        onChange={e => setPesquisa(e.target.value)}
        placeholder="Filtrar..."
        style={{ padding: '8px', width: '100%', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '6px' }}
      />
      <p style={{ color: '#888', marginBottom: '8px', fontSize: '13px' }}>
        {resultados.length} de {todasAsPalavras.length} resultados
      </p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {resultados.map(palavra => (
          <li key={palavra} style={{ padding: '5px 0', borderBottom: '1px solid #eee', fontSize: '14px' }}>
            {palavra}
          </li>
        ))}
      </ul>
      {resultados.length === 0 && (
        <p style={{ color: '#aaa', fontSize: '14px' }}>
          Sem resultados para "{pesquisa}"
        </p>
      )}
    </div>
  )
}

export default FiltroLista
