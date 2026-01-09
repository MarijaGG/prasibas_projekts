import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", fontFamily: "Arial" }}>
      <h1>Prasības un prasību specifikācija</h1>

      <h2>Kas ir prasības?</h2>
      <p>
        Prasības ir apraksts tam, ko sistēmai jāspēj darīt un kādi nosacījumi tai
        jāizpilda, lai apmierinātu lietotāja vajadzības.
      </p>

      <h2>Kas ir prasību specifikācija?</h2>
      <p>
        Prasību specifikācija ir strukturēts dokuments, kurā detalizēti un precīzi
        aprakstītas visas sistēmas prasības.
      </p>

      <h2>Ar ko tās atšķiras?</h2>
      <p>
        Prasības ir atsevišķi nosacījumi vai vajadzības, bet prasību specifikācija
        ir dokuments, kas šīs prasības apkopo un formalizē.
      </p>
    </div>
  );
}


export default App;
