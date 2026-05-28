// Exercício 3.1 — Lista de Compras (Guiado)
import { useState } from 'react'

function ListaCompras() {
  const [itens, setItens]       = useState(['Leite', 'Pão', 'Ovos'])
  const [novoItem, setNovoItem] = useState('')

  function adicionar() {
    if (novoItem.trim() === '') return
    setItens([...itens, novoItem.trim()])
    setNovoItem('')
  }

  function remover(indice) {
    setItens(itens.filter((_, i) => i !== indice))
  }

  return (
    <div style={{ padding: '24px', maxWidth: '320px' }}>
      <h2>Lista de Compras</h2>
      <p style={{ color: '#888', marginBottom: '16px' }}>
        {itens.length} {itens.length === 1 ? 'item' : 'itens'}
      </p>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input
          value={novoItem}
          onChange={e => setNovoItem(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && adicionar()}
          placeholder="Novo item..."
          style={{ flex: 1, padding: '8px', border: '1px solid #ddd', borderRadius: '6px' }}
        />
        <button onClick={adicionar}>Adicionar</button>
      </div>
      {itens.length === 0 && <p style={{ color: '#aaa' }}>Lista vazia.</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {itens.map((item, i) => (
          <li key={i} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 0',
            borderBottom: '1px solid #eee'
          }}>
            {item}
            <button
              onClick={() => remover(i)}
              style={{ color: '#e53e3e', background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' }}
            >✕</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ListaCompras
