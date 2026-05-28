// Exercício 1.4 — Acordeão
// TODO: implementa o acordeão seguindo as instruções da ficha.
//
// O componente deve:
// 1. Ter três secções que expandem e colapsam ao clicar no título
// 2. Apenas uma secção pode estar aberta de cada vez
// 3. Clicar numa secção já aberta fecha-a
//
// Dica: usa um estado que guarda o índice da secção aberta
//       (null se nenhuma estiver aberta)
//       setAberto(aberto === i ? null : i)

import { useState } from 'react'

const seccoes = [
  {
    titulo: 'O que é o React?',
    conteudo: 'React é uma biblioteca JavaScript para construir interfaces de utilizador através de componentes reutilizáveis.'
  },
  {
    titulo: 'O que é o JSX?',
    conteudo: 'JSX é uma extensão de sintaxe que permite escrever HTML dentro do JavaScript.'
  },
  {
    titulo: 'O que são Props?',
    conteudo: 'Props são a forma de passar dados de um componente pai para um filho.'
  }
]

function Acordeao() {
  const [aberto, setAberto] = useState(null)

  // TODO: implementa a função abrir/fechar cada secção

  return (
    <div style={{ padding: '24px', maxWidth: '480px' }}>
      <h2 style={{ marginBottom: '16px' }}>FAQ</h2>
      {seccoes.map((s, i) => (
        <div
          key={i}
          style={{
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            marginBottom: '8px',
            overflow: 'hidden'
          }}
        >
          <button
            onClick={() => {/* TODO: chamar a função para abrir/fechar aqui */}}
            style={{
              width: '100%',
              textAlign: 'left',
              padding: '14px 16px',
              background: aberto === i ? '#f0fdf4' : 'white',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 500,
              fontSize: '15px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            {s.titulo}
            <span style={{ fontSize: '18px', color: '#888' }}>
              {aberto === i ? '▼' : '▶'}
            </span>
          </button>
          {aberto === i && (
            <div style={{
              padding: '12px 16px',
              fontSize: '14px',
              color: '#555',
              lineHeight: '1.6',
              borderTop: '1px solid #e5e7eb'
            }}>
              {s.conteudo}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default Acordeao
