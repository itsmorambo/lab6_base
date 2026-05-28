// Exercício 5.2 — Meteorologia 🏋️
// TODO: implementa o cartão de meteorologia seguindo as instruções da ficha.
//
// O componente deve ter:
// 1. Um input e botão de pesquisa
// 2. Ao pesquisar, simula 1 segundo de carregamento (setTimeout)
// 3. Dados fictícios para pelo menos 4 cidades
// 4. Se a cidade existir, mostra um cartão com:
//    temperatura, descrição e ícone (☀️ 🌧️ ☁️ ⛈️ ⛅)
// 5. Se a cidade não existir, mostra mensagem de erro
// 6. Enquanto carrega, mostra "⏳ A pesquisar..."
//
// Padrão a seguir (igual ao SimuladorAPI):
//   aCarregar - true antes do setTimeout
//   erro      - mensagem se a cidade não for encontrada
//   meteo     - dados a apresentar se a cidade for encontrada
//   aCarregar - estado de carregamento

import { useState } from 'react'

const cidades = {
  Lisboa:  { temp: 22, desc: 'Ensolarado',    icone: '☀️' },
  Porto:   { temp: 17, desc: 'Nublado',        icone: '☁️' },
  Faro:    { temp: 28, desc: 'Ensolarado',     icone: '☀️' },
  Braga:   { temp: 14, desc: 'Chuvoso',        icone: '🌧️' }
}

function Meteorologia() {
  const [input, setInput]         = useState('')
  const [meteo, setMeteo]         = useState(null)
  const [aCarregar, setACarregar] = useState(false)
  const [erro, setErro]           = useState('')

  // TODO: implementa a função pesquisar
  // TODO: implementa o JSX

  return (
    <div style={{ padding: '24px' }}>
      <p style={{ color: '#aaa' }}>TODO: implementar meteorologia</p>
    </div>
  )
}

export default Meteorologia
