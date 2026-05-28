// Exercício 3.3 — Carrinho de Compras (Guiado)
import { useState } from 'react'

const produtos = [
  { id: 1, nome: 'Teclado',    preco: 49.99 },
  { id: 2, nome: 'Rato',       preco: 29.99 },
  { id: 3, nome: 'Monitor',    preco: 299.99 },
  { id: 4, nome: 'Headphones', preco: 79.99 }
]

function Carrinho() {
  const [carrinho, setCarrinho] = useState([])

  function adicionar(produto) {
    const existente = carrinho.find(i => i.id === produto.id)
    if (existente) {
      setCarrinho(carrinho.map(i =>
        i.id === produto.id
          ? { ...i, quantidade: i.quantidade + 1 }
          : i
      ))
    } else {
      setCarrinho([...carrinho, { ...produto, quantidade: 1 }])
    }
  }

  function remover(id) {
    setCarrinho(carrinho.filter(i => i.id !== id))
  }

  const total = carrinho.reduce((acc, i) => acc + i.preco * i.quantidade, 0)

  return (
    <div style={{ padding: '24px', display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
      <div style={{ minWidth: '200px' }}>
        <h3 style={{ marginBottom: '12px' }}>Produtos</h3>
        {produtos.map(p => (
          <div key={p.id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '8px 0',
            borderBottom: '1px solid #eee',
            gap: '10px'
          }}>
            <span style={{ fontSize: '14px' }}>{p.nome}</span>
            <span style={{ color: '#888', fontSize: '13px' }}>{p.preco}€</span>
            <button onClick={() => adicionar(p)} style={{ fontSize: '12px', padding: '4px 8px' }}>
              + Adicionar
            </button>
          </div>
        ))}
      </div>
      <div style={{ minWidth: '200px' }}>
        <h3 style={{ marginBottom: '12px' }}>
          Carrinho {carrinho.length > 0 && `(${carrinho.length})`}
        </h3>
        {carrinho.length === 0 && <p style={{ color: '#aaa', fontSize: '14px' }}>Vazio.</p>}
        {carrinho.map(item => (
          <div key={item.id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '8px 0',
            borderBottom: '1px solid #eee',
            gap: '10px'
          }}>
            <span style={{ flex: 1, fontSize: '14px' }}>
              {item.nome} <span style={{ color: '#888' }}>×{item.quantidade}</span>
            </span>
            <span style={{ fontSize: '13px' }}>{(item.preco * item.quantidade).toFixed(2)}€</span>
            <button
              onClick={() => remover(item.id)}
              style={{ color: '#e53e3e', background: 'none', border: 'none', cursor: 'pointer' }}
            >✕</button>
          </div>
        ))}
        {carrinho.length > 0 && (
          <p style={{ marginTop: '10px', fontWeight: 'bold', fontSize: '14px' }}>
            Total: {total.toFixed(2)}€
          </p>
        )}
      </div>
    </div>
  )
}

export default Carrinho
