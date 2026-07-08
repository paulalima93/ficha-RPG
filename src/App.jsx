import { useState } from 'react'
import './App.css'
import FichaVisual from './components/FichaVisual'
function App() {
  const [nome, setNome] = useState("")
  const [classe, setClasse] = useState("")
  const [forca, setForca] = useState(5)
  const [agilidade, setAgilidade] = useState(5)
  const [inteligencia, setInteligencia] = useState(10)

  const MAX_PONTOS = 20;
  const pontos_gastos = forca + agilidade + inteligencia
  const pontos_disponiveis = MAX_PONTOS - pontos_gastos

  const handleForca = (e) => {
    const novo_valor = Number(e.target.value);

    if (novo_valor - forca <= pontos_disponiveis) {
      setForca(novo_valor)
    }
  }

  const handleAgilidade = (e) => {
    const novo_valor = Number(e.target.value);

    if (novo_valor - agilidade <= pontos_disponiveis) {
      setAgilidade(novo_valor)
    }
  }

  const handleInteligencia = (e) => {
    const novo_valor = Number(e.target.value);

    if(novo_valor - inteligencia <= pontos_disponiveis){
      setInteligencia(novo_valor)
    }
  }


  return (
    <div className='rpg-container'>
      <div className='rpg-layout'>

        <div className='painel'>
          <h2 className='titulo-painel'>Criar Personagem</h2>

          <div className='grupo-input'>
            <label>Nome do Herói</label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className='input-texto'
            />
          </div>

          <div className="grupo-input">
            <label>Classe</label>
            <select
              value={classe}
              onChange={(e) => setClasse(e.target.value)}
              className="input-select"
            >
              <option value="">🛡️ Escolha sua classe</option>
              <option value="Guerreiro">⚔️ Guerreiro (Foco em Força)</option>
              <option value="Arqueiro">🏹 Arqueiro (Foco em Agilidade)</option>
              <option value="Mago">🔮 Mago (Foco em Inteligência)</option>
            </select>
          </div>

          <div className='slider-linha'>
            <div className='slider-info'>
              <span style={{ color: " #ef4444" }}> Força </span><span > {forca} </span>
            </div>
            <input
              type="range" min="1" max="20" value={forca}
              onChange={handleForca} className="input-range range-forca "
            />
          </div>

          <div className='slider-linha'>
            <div className='slider-info'>
              <span style={{ color: " #22c55e" }}> Agilidade </span><span > {agilidade} </span>
            </div>
            <input
              type="range" min="1" max="20" value={agilidade}
              onChange={handleAgilidade} className="input-range range-agilidade"
            />
          </div>

          <div className='slider-linha'>
            <div className='slider-info'>
              <span style={{ color: " #a855f7" }}> Inteligência </span><span > {inteligencia} </span>
            </div>
            <input
              type="range" min="1" max="20" value={inteligencia}
              onChange={handleInteligencia} className="input-range range-inteligencia"
            />
          </div>
        </div>
        <FichaVisual
          nome={nome}
          classe={classe}
          forca={forca}
          agilidade={agilidade}
          inteligencia={inteligencia}
        />

      </div>
    </div>
  )
}

export default App
