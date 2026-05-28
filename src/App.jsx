import Contador from './components/Contador'
import Semaforo from './components/Semaforo'
import Toggle from './components/Toggle'
import Acordeao from './components/Acordeao'
import Saudacao from './components/Saudacao'
import ConversorTexto from './components/ConversorTexto'
import FormularioRegisto from './components/FormularioRegisto'
import CalculadoraIMC from './components/CalculadoraIMC'
import ListaCompras from './components/ListaCompras'
import TodoList from './components/TodoList'
import Carrinho from './components/Carrinho'
import TabelaClassificacao from './components/TabelaClassificacao'
import DemoUseEffect from './components/DemoUseEffect'
import FiltroLista from './components/FiltroLista'
import SimuladorAPI from './components/SimuladorAPI'
import Meteorologia from './components/Meteorologia'
import ListaProdutos from './components/ListaProdutos'
import Quiz from './components/Quiz'
import FiltroCategorias from './components/FiltroCategorias'

const seccoes = [
  {
    titulo: '1. useState — Valores Simples',
    componentes: [
      { label: '1.1 Contador (guiado)', comp: <Contador /> },
      { label: '1.2 Semáforo', /*comp: <Semaforo /> */}, // TODO: Descomentar quando o exercício estiver implementado
      { label: '1.3 Toggle', /*comp: <Toggle /> */}, // TODO: Descomentar quando o exercício estiver implementado
      { label: '1.4 Acordeão', comp: <Acordeao /> }
    ]
  },
  {
    titulo: '2. useState — Strings e Inputs',
    componentes: [
      { label: '2.1 Saudação (guiado)', comp: <Saudacao /> },
      { label: '2.2 Conversor de Texto', comp: <ConversorTexto /> },
      { label: '2.3 Formulário Registo', comp: <FormularioRegisto /> },
      { label: '2.4 Calculadora IMC', comp: <CalculadoraIMC /> }
    ]
  },
  {
    titulo: '3. useState — Arrays e Objectos',
    componentes: [
      { label: '3.1 Lista de Compras (guiado)', comp: <ListaCompras /> },
      { label: '3.2 Todo List', comp: <TodoList /> },
      { label: '3.3 Carrinho (guiado)', comp: <Carrinho /> },
      { label: '3.4 Tabela de Classificação', comp: <TabelaClassificacao /> }
    ]
  },
  {
    titulo: '4. useEffect',
    componentes: [
      { label: '4.1 Demo useEffect (guiado)', comp: <DemoUseEffect /> },
      { label: '4.2 Filtro de Lista', comp: <FiltroLista /> },
      { label: '4.3 Filtro Categorias', comp: <FiltroCategorias /> }
    ]
  },
  {
    titulo: '5. Renderização Condicional e de Listas',
    componentes: [
      { label: '5.1 Simulador API (guiado)', comp: <SimuladorAPI /> },
      { label: '5.2 Meteorologia', comp: <Meteorologia /> },
      { label: '5.3 Lista de Produtos', comp: <ListaProdutos /> },
      { label: '5.4 Quiz', comp: <Quiz /> }
    ]
  }
]

function Secção({ titulo, componentes }) {
  return (
    <section style={{ marginBottom: '48px' }}>
      <h2 style={{
        fontSize: '14px',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        color: '#888',
        marginBottom: '16px',
        paddingBottom: '8px',
        borderBottom: '1px solid #e5e7eb'
      }}>
        {titulo}
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: '16px'
      }}>
        {componentes.map(({ label, comp }) => (
          <div key={label} style={{
            background: 'white',
            border: '1px solid #e5e7eb',
            borderRadius: '12px',
            overflow: 'hidden'
          }}>
            <div style={{
              padding: '8px 16px',
              background: '#f8fafc',
              borderBottom: '1px solid #e5e7eb',
              fontSize: '12px',
              fontFamily: 'monospace',
              color: '#555'
            }}>
              {label}
            </div>
            {comp}
          </div>
        ))}
      </div>
    </section>
  )
}

function App() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' }}>
      <h1 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '8px' }}>
        Módulo 6: Gestão de Estado
      </h1>
      <p style={{ color: '#888', fontSize: '14px', marginBottom: '40px' }}>
        Cada cartão corresponde a um exercício da ficha.
        Os exercícios autónomos estão marcados com TODO.
      </p>

      {seccoes.map(s => (
        <Secção key={s.titulo} titulo={s.titulo} componentes={s.componentes} />
      ))}
    </div>
  )
}

export default App
