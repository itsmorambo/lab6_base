// Exercício 2.4 — Calculadora de IMC
// Implementa a lógica de gestão deestado.
//
// TODO 1: importa useState
// TODO 2: declara os estados 'peso' e 'altura', ambos inicializados a ''
// TODO 3: liga cada input ao seu estado (value + onChange)
// TODO 4: calcula imc = peso / (altura * altura) — só quando ambos > 0
// TODO 5: classifica:
//         < 18.5 → { texto: 'Abaixo do peso', cor: '#3b82f6' }
//         < 25   → { texto: 'Peso normal',    cor: '#22c55e' }
//         < 30   → { texto: 'Excesso de peso', cor: '#f59e0b' }
//         >= 30  → { texto: 'Obesidade',       cor: '#ef4444' }
// TODO 6: mostra o bloco de resultado apenas quando imc existe
// Nota: para converter valores para números reais (float), usa parseFloat()

function CalculadoraIMC() {

  // TODO: as variáveis abaixo devem ser declaradas como estado
  const peso   = ''
  const altura = ''

  // TODO: calcula imc e classe
  const imc    = null
  const classe = null

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', fontSize: '13px', marginBottom: '4px', color: '#374151' }}>
          Peso (kg)
        </label>
        <input
          type="number"
          value={peso}
          onChange={e => { /* TODO: setPeso(e.target.value) */ }}
          placeholder="ex: 70"
          style={{ padding: '8px', width: '100%', border: '1px solid #ddd', borderRadius: '6px' }}
        />
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '13px', marginBottom: '4px', color: '#374151' }}>
          Altura (m)
        </label>
        <input
          type="number"
          value={altura}
          onChange={e => { /* TODO: setAltura(e.target.value) */ }}
          placeholder="ex: 1.75"
          step="0.01"
          style={{ padding: '8px', width: '100%', border: '1px solid #ddd', borderRadius: '6px' }}
        />
      </div>
      {/* TODO: mostra este bloco apenas quando imc existe */}
      {imc && (
        <div style={{
          border: `2px solid ${classe.cor}`, borderRadius: '10px',
          padding: '14px', textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: classe.cor }}>
            {imc.toFixed(1)}
          </div>
          <div style={{ color: classe.cor, fontWeight: 500, marginTop: '4px' }}>
            {classe.texto}
          </div>
        </div>
      )}
    </div>
  )
}

export default CalculadoraIMC
