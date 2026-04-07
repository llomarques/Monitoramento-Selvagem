
// import React from 'react';
import './App.css';
import AnimalCard from './components/AnimalCard';

function App() {
  return (
    <div className="app">

      {/* ===== CABEÇALHO ===== */}
      <header className="header">
        <p className="headerLabel">🌿 Reserva Ambiental Ecológica</p>
        <h1 className="headerTitle">Painel de Monitoramento</h1>
        <p className="headerSubtitle">Registro de animais resgatados — Sistema de triagem de risco</p>
      </header>

      
      <main className="grid">

       
        <AnimalCard
          name="Tigre de Bengala"
          species="Panthera tigris tigris"
          isDangerous={true}
        />

        <AnimalCard
          name="Lontra Gigante"
          species="Pteronura brasiliensis"
          isDangerous={false}
        />

      
        <AnimalCard
          name="Onça-Pintada"
          species="Panthera onca"
          isDangerous={true}
        />

    
        <AnimalCard
          name="Capivara"
          species="Hydrochoerus hydrochaeris"
          isDangerous={false}
        />

       
        <AnimalCard
          name="Tamanduá-Bandeira"
          species="Myrmecophaga tridactyla"
          isDangerous={false}
        />

      </main>

      <footer className="footer">
        <p>Sistema desenvolvido para monitoramento e bem-estar animal · Reserva Ecológica 2025</p>
      </footer>

    </div>
  );
}

export default App;