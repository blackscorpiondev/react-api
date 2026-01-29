import React from "react";
// Composant pour afficher une carte utilisateur
function UserCard({ user }) {
  return (
    <li key={user.id}>
      {user.name} - {user.email}
    </li>
  );
}

export default UserCard;
