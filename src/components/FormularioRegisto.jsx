// Exercício 2.3 — Formulário com Múltiplos Estados
import { useState } from 'react'

function FormularioRegisto() {
  // TODO: declara os estados
  const nome      = ''
  const email     = ''
  const idade     = ''
  const submetido = false


  function submeter(e) {
    e.preventDefault()
    // TODO: implementa a lógica de submissão do formulário
    // Deves garantir que os campos não estão vazios
  }

  function resetar() {
    // TODO: implementa a função de reset do formulário (voltar ao estado inicial)
  }

  if (submetido) {
    return (
      <div style={{ padding: '24px' }}>
        <h3 style={{ marginBottom: '12px' }}>Registo concluído!</h3>
        <p><strong>Nome:</strong> {nome}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Idade:</strong> {idade}</p>
        <button onClick={resetar} style={{ marginTop: '16px', padding: '8px 16px' }}>
          Novo registo
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submeter} style={{ padding: '24px' }}>
      <h2 style={{ marginBottom: '20px' }}>Registo</h2>
      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', marginBottom: '4px' }}>Nome</label>
        {/*TODO: adicionar o value e o o método onChange ao input abaixo
            value=
            onChange= 
            
            ! O setter deve receber como input "e.target.value"
            Ex: set(e.target.value)
        */}
        <input
          style={{ padding: '8px', width: '100%', border: '1px solid #ddd', borderRadius: '6px' }}
        />
      </div>
      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', marginBottom: '4px' }}>Email</label>
        {/*TODO: adicionar o value e o o método onChange ao input abaixo
            value=
            onChange= 
            
            ! O setter deve receber como input "e.target.value"
            Ex: set(e.target.value)
        */}
        <input
          type="email"
          style={{ padding: '8px', width: '100%', border: '1px solid #ddd', borderRadius: '6px' }}
        />
      </div>
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '4px' }}>Idade</label>
        {/*TODO: adicionar o value e o o método onChange ao input abaixo
            value=
            onChange= 
            
            ! O setter deve receber como input "e.target.value"
            Ex: set(e.target.value)
        */}
        <input
          type="number"
          style={{ padding: '8px', width: '100%', border: '1px solid #ddd', borderRadius: '6px' }}
        />
      </div>
      <button type="submit" style={{ padding: '10px 24px', width: '100%' }}>
        Registar
      </button>
    </form>
  )
}

export default FormularioRegisto
