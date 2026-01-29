import React from "react";
import UserList from "./components/UserList"; // Importation de notre composant
import "./styles.css"; // Importation de nos styles personnalisés

function App() {
  return (
    <div className="App">
      <h1>Annuaire des Utilisateurs</h1>
      <UserList /> {/* Intégration du composant UserList */}
    </div>
  );
}

export default App;
