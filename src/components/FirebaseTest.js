// src/App.js (o donde quieras mostrar tu componente de prueba)
import React from 'react';
import FirebaseTest from './components/FirebaseTest'; // Ajusta la ruta

function App() {
    return (
        <div className="App">
            <header className="App-header">
                <FirebaseTest />
                {/* Otros componentes de tu app */}
            </header>
        </div>
    );
}

export default App;
