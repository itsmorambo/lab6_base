// Exercício 3.4 — Tabela de Classificação 🏋️
// TODO: implementa a tabela seguindo as instruções da ficha.
//
// O componente deve:
// 1. Mostrar os jogadores numa tabela: posição, nome, pontos, nível
// 2. Ter um <select> para ordenar por "Pontos" (ordem descendente) ou "Nome" (alfabético)
// 3. Ter um botão "+ 100" em cada linha que adiciona 100 pontos
//    e re-ordena a tabela automaticamente
//
// Dica: para atualizar um jogador específico:
//   setJogadores(jogadores.map(j =>
//     j.id === id ? { ...j, pontos: j.pontos + 100 } : j
//   ))

import { useState } from 'react'

const jogadoresIniciais = [
  { id: 1, nome: 'Ana',   pontos: 1450, nivel: 'Ouro' },
  { id: 2, nome: 'Bruno', pontos: 980,  nivel: 'Prata' },
  { id: 3, nome: 'Carla', pontos: 2100, nivel: 'Platina' },
  { id: 4, nome: 'David', pontos: 760,  nivel: 'Bronze' },
  { id: 5, nome: 'Ernesto',   pontos: 1820, nivel: 'Ouro' }
]

function TabelaClassificacao() {
  const [jogadores, setJogadores] = useState(jogadoresIniciais)
  const [ordem, setOrdem]         = useState('pontos')

  // TODO: implementa a ordenação e a função adicionarPontos
  // TODO: implementa o JSX da tabela

  const ordenados = [...jogadores].sort((a, b) =>
    ordem === 'pontos'
      ? b.pontos - a.pontos
      : a.nome.localeCompare(b.nome)
  )

  function adicionarPontos(id) {
    // TODO: implementar a lógica de adicionar 100 pontos ao jogador com o id especificado
  }

  return (
<div style={{ padding: '24px' }}>
      <h2 style={{ marginBottom: '16px' }}>Classificação</h2>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ marginRight: '8px' }}>Ordenar por:</label>
        <select
          value={ordem}
          onChange={e => setOrdem(e.target.value)}
          style={{ padding: '6px' }}
        >
          <option value="pontos">Pontos</option>
          <option value="nome">Nome</option>
        </select>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #e5e7eb', background: '#f9fafb' }}>
            <th style={{ padding: '10px', textAlign: 'left' }}>#</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Nome</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Pontos</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Nível</th>
            <th style={{ padding: '10px' }}></th>
          </tr>
        </thead>
        <tbody>
          {ordenados.map((j, pos) => (
            <tr key={j.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
              <td style={{ padding: '10px', color: '#888' }}>{pos + 1}</td>
              <td style={{ padding: '10px', fontWeight: 500 }}>{j.nome}</td>
              <td style={{ padding: '10px' }}>{j.pontos}</td>
              <td style={{ padding: '10px', fontSize: '13px', color: '#666' }}>{j.nivel}</td>
              <td style={{ padding: '10px' }}>
                <button
                  onClick={() => adicionarPontos(j.id)}
                  style={{ fontSize: '12px', padding: '4px 8px' }}
                >
                  + 100
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TabelaClassificacao
