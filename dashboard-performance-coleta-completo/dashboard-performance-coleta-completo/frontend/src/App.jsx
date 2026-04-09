import { useEffect, useState } from 'react'

const untilData = {
  title: 'Performance de Coleta - Até 13:00',
  updatedAt: 'Última atualização: aguardando importação',
  realizado: '18,57%',
  baixadas: '13',
  estimativa: '90%',
  bars: [
    { label: 'Cadastradas', value: 131, color: '#3B82F6' },
    { label: 'Realizadas', value: 13, color: '#22C55E' },
    { label: 'Fora da meta', value: 8, color: '#F59E0B' },
    { label: 'Pendentes', value: 50, color: '#EF4444' },
  ],
}

const afterData = {
  title: 'Performance de Coleta - Após 13:00',
  updatedAt: 'Última atualização: aguardando importação',
  realizado: '25,00%',
  baixadas: '7',
  estimativa: '84%',
  bars: [
    { label: 'Cadastradas', value: 88, color: '#3B82F6' },
    { label: 'Realizadas', value: 22, color: '#22C55E' },
    { label: 'Fora da meta', value: 5, color: '#F59E0B' },
    { label: 'Pendentes', value: 61, color: '#EF4444' },
  ],
}

function Gauge({ label, value }) {
  return (
    <div className="card">
      <div className="gauge">
        <div className="gauge-ring" />
        <div className="gauge-value">{value}</div>
      </div>
      <div className="card-label">{label}</div>
    </div>
  )
}

function NumberCard({ label, value }) {
  return (
    <div className="card">
      <div className="number-value">{value}</div>
      <div className="card-label">{label}</div>
    </div>
  )
}

function Bars({ items }) {
  const max = Math.max(...items.map(i => i.value), 1)
  return (
    <div className="bars">
      {items.map(item => (
        <div key={item.label} className="bar-item">
          <div
            className="bar"
            style={{ height: `${(item.value / max) * 180}px`, background: item.color }}
          />
          <div className="bar-value">{item.value}</div>
          <div className="bar-label">{item.label}</div>
        </div>
      ))}
    </div>
  )
}

function Dashboard({ data }) {
  return (
    <div className="page">
      <header className="header">
        <h1>{data.title}</h1>
        <p>{data.updatedAt}</p>
      </header>

      <section className="top-cards">
        <Gauge label="Realizado" value={data.realizado} />
        <NumberCard label="Baixadas na última hora" value={data.baixadas} />
        <Gauge label="Estimativa" value={data.estimativa} />
      </section>

      <section className="chart-card">
        <h2>Resumo Operacional</h2>
        <Bars items={data.bars} />
      </section>
    </div>
  )
}

function ImportScreen() {
  return (
    <div className="page">
      <header className="header">
        <h1>Importar Planilha</h1>
        <p>Substitui completamente a base atual</p>
      </header>
      <section className="chart-card">
        <div className="upload-box">
          <input type="file" />
          <button>Importar arquivo</button>
        </div>
      </section>
    </div>
  )
}

export default function App() {
  const [tab, setTab] = useState('until')

  useEffect(() => {
    const id = setInterval(() => {
      setTab(current => (current === 'until' ? 'after' : 'until'))
    }, 60000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="app-shell">
      <nav className="tabs">
        <button className={tab === 'until' ? 'active' : ''} onClick={() => setTab('until')}>Até 13:00</button>
        <button className={tab === 'after' ? 'active' : ''} onClick={() => setTab('after')}>Após 13:00</button>
        <button className={tab === 'import' ? 'active' : ''} onClick={() => setTab('import')}>Importar Planilha</button>
      </nav>

      {tab === 'until' && <Dashboard data={untilData} />}
      {tab === 'after' && <Dashboard data={afterData} />}
      {tab === 'import' && <ImportScreen />}
    </div>
  )
}
