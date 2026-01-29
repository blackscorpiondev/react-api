import React, { useState, useEffect } from "react";
import axios from "axios";
import "../tableStyles.css";

// Composant pour afficher la liste des utilisateurs
function UserList() {
  const [listOfUser, setListOfUser] = useState([]);// État pour stocker la liste des utilisateurs
  const [loading, setLoading] = useState(true);// État pour gérer le chargement
  const [error, setError] = useState(null);// État pour gérer les erreurs

  // Utilisation de useEffect pour récupérer les données des utilisateurs au montage du composant

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")// Requête GET pour récupérer les utilisateurs
      .then(response => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erreur lors de la récupération des utilisateurs :", error);
        setError("Impossible de charger les utilisateurs. Veuillez réessayer plus tard.");
        setLoading(false);
      });
  }, []);
// Affichage du chargement
  if (loading) {
    return (
      <div className="table-container">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }
// Gestion des erreurs
  if (error) {
    return (
      <div className="table-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }
// Rendu du tableau des utilisateurs
  return (
    <div className="table-container">
      <h2>Liste des utilisateurs</h2>
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Email</th>
            <th>Téléphone</th>
            <th>Entreprise</th>
          </tr>
        </thead>
        <tbody>
          {listOfUser.map(user => {
            const nameParts = user.name.split(" ");// Séparation du nom complet en parties
            const firstName = nameParts[0];// Extraction du prénom
            const lastName = nameParts.slice(1).join(" ");// Extraction du nom de famille
            // Rendu d'une ligne de tableau pour chaque utilisateur
            return (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td className="name-cell">{lastName}</td>
                <td className="name-cell">{firstName}</td>
                <td className="email-cell">{user.email}</td>
                <td>{user.phone}</td>
                <td className="company-cell">{user.company.name}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;
