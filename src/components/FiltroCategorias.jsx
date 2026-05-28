// Exercício 4.3 — Filtro com Categorias
// A interface está construída. Implementa apenas a lógica de estado.
//
// Tal como no 4.3 Filtro de Lista, a pesquisa deve filtrar os resultados
// usando useEffect. Desta vez há também uma categoria seleccionável,
// e o useEffect deve reagir a ambos os estados.
//
// TODO 1: importa useState e useEffect
// TODO 2: declara o estado 'pesquisa' inicializado a ''
// TODO 3: declara o estado 'categoria' inicializado a 'Todas'
// TODO 4: declara o estado 'resultados' inicializado a todosOsLivros
// TODO 5: implementa o useEffect que filtra os livros quando
//         'pesquisa' ou 'categoria' mudam:
//         - filtra por categoria (se não for 'Todas')
//         - filtra por pesquisa no título ou autor
//         - array de dependências: [pesquisa, categoria]
// TODO 6: liga os controlos aos seus estados (value + onChange)

const todosOsLivros = [
    { id: 1, titulo: 'O Senhor dos Anéis',     autor: 'Tolkien',    categoria: 'Fantasia' },
    { id: 2, titulo: 'Harry Potter',            autor: 'Rowling',    categoria: 'Fantasia' },
    { id: 3, titulo: 'Duna',                    autor: 'Herbert',    categoria: 'Ficção Científica' },
    { id: 4, titulo: 'Fundação',                autor: 'Asimov',     categoria: 'Ficção Científica' },
    { id: 5, titulo: 'Neuromancer',             autor: 'Gibson',     categoria: 'Ficção Científica' },
    { id: 6, titulo: 'Crime e Castigo',         autor: 'Dostoiévski', categoria: 'Clássico' },
    { id: 7, titulo: 'Dom Quixote',             autor: 'Cervantes',  categoria: 'Clássico' },
    { id: 8, titulo: 'O Processo',              autor: 'Kafka',      categoria: 'Clássico' },
    { id: 9, titulo: 'O Código Da Vinci',       autor: 'Brown',      categoria: 'Thriller' },
    { id: 10, titulo: 'O Nome da Rosa',         autor: 'Eco',        categoria: 'Thriller' }
  ]
  
  const categorias = ['Todas', ...new Set(todosOsLivros.map(l => l.categoria))]
  
  function FiltroComCategorias() {
    // TODO: declara os estados
    const pesquisa  = ''
    const categoria = 'Todas'
    const resultados = todosOsLivros
  
    // TODO: useEffect que filtra resultados quando pesquisa ou categoria mudam
  
    return (
      <div style={{ padding: '24px' }}>
  
        {/* controlos */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
          <input
            value={pesquisa}
            onChange={e => { /* TODO: setPesquisa(e.target.value) */ }}
            placeholder="Pesquisar título ou autor..."
            style={{
              flex: 1, minWidth: '160px', padding: '8px',
              border: '1px solid #ddd', borderRadius: '6px', fontSize: '13px'
            }}
          />
          <select
            value={categoria}
            onChange={e => { /* TODO */ }}
            style={{
              padding: '8px', border: '1px solid #ddd',
              borderRadius: '6px', fontSize: '13px'
            }}
          >
            {categorias.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
  
        {/* contador */}
        <p style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '10px' }}>
          {resultados.length} de {todosOsLivros.length} livros
        </p>
  
        {/* lista */}
        {resultados.length === 0 && (
          <p style={{ color: '#9ca3af', fontSize: '13px' }}>
            Nenhum livro encontrado.
          </p>
        )}
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {resultados.map(livro => (
            <li key={livro.id} style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', padding: '8px 0',
              borderBottom: '1px solid #f3f4f6'
            }}>
              <div>
                <span style={{ fontWeight: 500, fontSize: '14px' }}>
                  {livro.titulo}
                </span>
                <span style={{ fontSize: '12px', color: '#9ca3af', marginLeft: '8px' }}>
                  {livro.autor}
                </span>
              </div>
              <span style={{
                fontSize: '11px', padding: '2px 8px',
                background: '#f3f4f6', borderRadius: '99px', color: '#6b7280'
              }}>
                {livro.categoria}
              </span>
            </li>
          ))}
        </ul>
  
      </div>
    )
  }
  
  export default FiltroComCategorias