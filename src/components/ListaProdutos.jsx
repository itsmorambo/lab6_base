// Exercício 5.3 — Lista de Produtos 🏋️
// A interface está construída. Implementa apenas a lógica de estado.
//
// TODO 1: importa useState
// TODO 2: declara o estado 'pesquisa' inicializado a ''
// TODO 3: declara o estado 'categoria' inicializado a 'Todas'
// TODO 4: declara o estado 'ordem' inicializado a 'nome'
// TODO 5: liga cada controlo ao seu estado (value + onChange)
// TODO 6: calcula 'filtrados' encadeando .filter() e .sort():


const produtos = [
  { id: 1, nome: 'Monitor',  categoria: 'Periféricos',   preco: 299 },
  { id: 2, nome: 'Teclado',  categoria: 'Periféricos',   preco: 49 },
  { id: 3, nome: 'SSD',      categoria: 'Armazenamento', preco: 89 },
  { id: 4, nome: 'RAM 16GB', categoria: 'Memória',       preco: 65 },
  { id: 5, nome: 'Rato',     categoria: 'Periféricos',   preco: 29 },
  { id: 6, nome: 'HDD 2TB',  categoria: 'Armazenamento', preco: 55 }
]

const categorias = ['Todas', ...new Set(produtos.map(p => p.categoria))]

function ListaProdutos() {
  // TODO: declara os estados
  const pesquisa  = ''
  const categoria = 'Todas'
  const ordem     = 'nome'

  // TODO: calcula os produtos resultantes da filtragem
  const filtrados = produtos

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
        <input
          value={pesquisa}
          onChange={e => { /* TODO */ }}
          placeholder="Pesquisar..."
          style={{ padding: '7px', flex: 1, minWidth: '100px', border: '1px solid #ddd', borderRadius: '6px' }}
        />
        <select
          value={categoria}
          onChange={e => { /* TODO */ }}
          style={{ padding: '7px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '13px' }}
        >
          {categorias.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select
          value={ordem}
          onChange={e => { /* TODO */ }}
          style={{ padding: '7px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '13px' }}
        >
          <option value="nome">Nome</option>
          <option value="preco">Preço</option>
        </select>
      </div>
      <p style={{ color: '#9ca3af', fontSize: '12px', marginBottom: '10px' }}>
        {filtrados.length} de {produtos.length} produtos
      </p>
      {filtrados.length === 0 && <p style={{ color: '#9ca3af', fontSize: '13px' }}>Nenhum produto encontrado.</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filtrados.map(p => (
          <li key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f3f4f6' }}>
            <div>
              <span style={{ fontWeight: 500, fontSize: '14px' }}>{p.nome}</span>
              <span style={{ marginLeft: '8px', fontSize: '11px', color: '#9ca3af' }}>{p.categoria}</span>
            </div>
            <span style={{ fontWeight: 500, fontSize: '14px' }}>{p.preco}€</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ListaProdutos
