// Exercício 1.2 — Semáforo

import { useState } from 'react'

const cores = ['vermelho', 'amarelo', 'verde']

const estilos = {
  vermelho: { bg: '#ef4444', label: 'Pare' },
  amarelo:  { bg: '#eab308', label: 'Atenção' },
  verde:    { bg: '#22c55e', label: 'Avance' }
}

function Semaforo() {

  // TODO: implementa a gestão do estado da cor do semáforo
  

  function avancar() {
    // TODO: esta função deve avançar para a próxima cor no ciclo
  }


  return (
    <div style={{ padding: '24px', textAlign: 'center' }}>
      <h2 style={{ marginBottom: '20px' }}>Semáforo</h2>

      {/* caixa do semáforo */}
      <div style={{
        background: '#222',
        borderRadius: '12px',
        padding: '16px',
        display: 'inline-flex',
        flexDirection: 'column',
        gap: '12px',
        marginBottom: '20px'
      }}>
        {cores.map(cor => (
          <div
            key={cor}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: corActual === cor
                ? estilos[cor].bg
                : '#444',
              transition: 'background 0.3s'
            }}
          />
        ))}
      </div>

      <p style={{ fontSize: '18px', marginBottom: '16px' }}>
        <strong>{corActual}</strong> — {estilos[corActual].label}
      </p>

      <button onClick={avancar} style={{ padding: '8px 20px' }}>
        Avançar
      </button>
    </div>
  )
}

export default Semaforo
