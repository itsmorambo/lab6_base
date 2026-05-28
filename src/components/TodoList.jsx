// Exercício 3.2 — Todo List
//
// TODO 1: importa useState
// TODO 2: declara o estado 'tarefas' com tarefasIniciais
// TODO 3: declara o estado 'novaTarefa' inicializado a ''
// TODO 4: função adicionar():
//         setTarefas([...tarefas, { id: Date.now(), texto: novaTarefa.trim(), concluida: false }])
//         setNovaTarefa('')
// TODO 5: função alternarConcluida(id):
//         setTarefas(tarefas.map(t => t.id === id ? { ...t, concluida: !t.concluida } : t))
// TODO 6: função limparConcluidas():
//         setTarefas(tarefas.filter(t => !t.concluida))
// TODO 7: calcula concluidas = tarefas.filter(t => t.concluida).length

const tarefasIniciais = [
  { id: 1, texto: 'Estudar React', concluida: false },
  { id: 2, texto: 'Fazer a ficha', concluida: false },
  { id: 3, texto: 'Rever os slides', concluida: true }
]

function TodoList() {
  // TODO: declara os estados
  const tarefas    = tarefasIniciais
  const novaTarefa = ''

  function adicionar() { /* TODO */ }
  function alternarConcluida(id) { /* TODO */ }
  function limparConcluidas() { /* TODO */ }

  // TODO: const concluidas = tarefas.filter(t => t.concluida).length
  const concluidas = 0

  return (
    <div style={{ padding: '24px' }}>
      <p style={{ color: '#9ca3af', fontSize: '13px', marginBottom: '12px' }}>
        {concluidas} de {tarefas.length} tarefas concluídas
      </p>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
        <input
          value={novaTarefa}
          onChange={e => { /* TODO: setNovaTarefa(e.target.value) */ }}
          onKeyDown={e => e.key === 'Enter' && adicionar()}
          placeholder="Nova tarefa..."
          style={{ flex: 1, padding: '8px', border: '1px solid #ddd', borderRadius: '6px' }}
        />
        <button onClick={adicionar}>Adicionar</button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0, marginBottom: '12px' }}>
        {tarefas.map(t => (
          <li key={t.id} style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '8px 0', borderBottom: '1px solid #f3f4f6'
          }}>
            <input
              type="checkbox"
              checked={t.concluida}
              onChange={() => alternarConcluida(t.id)}
              style={{ cursor: 'pointer' }}
            />
            <span style={{
              fontSize: '14px', flex: 1,
              textDecoration: t.concluida ? 'line-through' : 'none',
              color: t.concluida ? '#9ca3af' : '#111'
            }}>
              {t.texto}
            </span>
          </li>
        ))}
      </ul>
      {concluidas > 0 && (
        <button onClick={limparConcluidas} style={{ fontSize: '12px', color: '#9ca3af' }}>
          Limpar concluídas ({concluidas})
        </button>
      )}
    </div>
  )
}

export default TodoList
