// Exercício 1.3 — Toggle
import { useState } from 'react'

function Toggle() {
  // TODO: implementa a gestão do estado do toggle

  return (
    <div style={{ padding: '24px' }}>
      <div
        onClick={() => setActivo(!activo)}
        style={{
          width: '56px',
          height: '28px',
          borderRadius: '99px',
          background: activo ? '#22c55e' : '#d1d5db',
          cursor: 'pointer',
          position: 'relative',
          transition: 'background 0.2s'
        }}
      >
        <div style={{
          width: '22px',
          height: '22px',
          borderRadius: '50%',
          background: 'white',
          position: 'absolute',
          top: '3px',
          left: activo ? '31px' : '3px',
          transition: 'left 0.2s'
        }} />
      </div>
      <p style={{ marginTop: '12px' }}>
        
        Estado: <strong>{/* TODO: mostrar o estado do toggle: ativo ou desligado */}</strong>
      </p>
    </div>
  )
}

export default Toggle
