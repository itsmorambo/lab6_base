// Exercício 5.4 — Quiz 🏋️
// TODO: implementa o quiz seguindo as instruções da ficha.
//
// O componente deve ter:
// 1. Array de pelo menos 5 perguntas com:
//    { pergunta, opcoes: [...], correcta: índice }
// 2. Mostrar uma pergunta de cada vez
// 3. Ao seleccionar uma opção, mostrar se estava correcta (verde) ou errada (vermelho)
// 4. Botão "Próxima" avança para a pergunta seguinte
// 5. No fim: "Acertaste X de Y perguntas"
// 6. Botão "Recomeçar" repõe o quiz
//
// Estados necessários:
//   indice        → pergunta actual (começa em 0)
//   seleccionada  → índice da opção escolhida (null se ainda não respondeu)
//   pontuacao     → número de respostas correctas
//   terminado     → true quando acabam as perguntas

import { useState } from 'react'

const perguntas = [
  {
    pergunta: 'Qual é o hook usado para guardar estado num componente React?',
    opcoes: ['useEffect', 'useState', 'useContext', 'useRef'],
    correcta: 1
  },
  {
    pergunta: 'O que significa JSX?',
    opcoes: ['JavaScript XML', 'Java Syntax Extension', 'JavaScript Extra', 'JSON XML'],
    correcta: 0
  },
  {
    pergunta: 'Qual array de dependências faz o useEffect correr apenas uma vez?',
    opcoes: ['[true]', 'undefined', '[]', '[null]'],
    correcta: 2
  },
  {
    pergunta: 'Como se passa dados de um componente pai para um filho?',
    opcoes: ['Estado', 'Props', 'Contexto', 'Refs'],
    correcta: 1
  },
  {
    pergunta: 'Qual método cria um novo array sem modificar o original?',
    opcoes: ['.push()', '.splice()', '.pop()', '.filter()'],
    correcta: 3
  }
]

function Quiz() {
  const [indice, setIndice]             = useState(0)
  const [seleccionada, setSeleccionada] = useState(null)
  const [pontuacao, setPontuacao]       = useState(0)
  const [terminado, setTerminado]       = useState(false)

  // TODO: implementa as funções seleccionar, proxima, recomecar
  // TODO: implementa o JSX — ecrã de pergunta e ecrã de resultado final

  return (
    <div style={{ padding: '24px' }}>
      <p style={{ color: '#aaa' }}>TODO: implementar quiz</p>
    </div>
  )
}

export default Quiz
