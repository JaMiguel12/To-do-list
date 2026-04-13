import { useState } from 'react';
import './App.css';

function App() {
  // État initial de la liste des tâches
  const [taches, setTaches] = useState([
    { id: 1, texte: 'Finir de manger', fait: false },
    { id: 2, texte: 'Comprendre React', fait: false }
  ]);

  // État initial du contenu de l'input
  const [nouvelleTache, setNouvelleTache] = useState('');

  // Fonction pour ajouter une tâche
  const ajouterTache = () => {
    if (nouvelleTache.trim() === '') return;

    const nouvelle = {
      id: Date.now(), 
      texte: nouvelleTache,
      fait: false
    };

    // ... ancien tableau + nouvelle tâche (spread operator)
    setTaches([...taches, nouvelle]);
    setNouvelleTache(''); 
  };

  // Fonction pour supprimer une tâche
  const supprimerTache = (id) => {
    // On garde seulement les tâches dont l'id est différent
    const tachesRestantes = taches.filter(tache => tache.id !== id);
    setTaches(tachesRestantes);
  };

  return (
    <div className="todo-container">
      <h1>Ma Todo List</h1>

      {/* Zone d'ajout */}
      <div className="ajout">
        <input
          type="text"
          value={nouvelleTache}
          onChange={(e) => setNouvelleTache(e.target.value)}
          placeholder="Écrire une tâche..."
          onKeyPress={(e) => e.key === 'Enter' && ajouterTache()}
        />
        <button onClick={ajouterTache}>Ajouter</button>
      </div>

      {/* Liste des tâches */}
      <ul className="liste">
        {taches.map(tache => (
          <li key={tache.id} className={tache.fait ? 'termine' : ''}>
            <span onClick={() => basculerFait(tache.id)}>
              {tache.texte}
            </span>
            <button onClick={() => supprimerTache(tache.id)}>❌</button>
          </li>
        ))}
      </ul>

      {/* Petit compteur */}
      <p>
        {taches.filter(t => !t.fait).length} tâche(s) restante(s)
      </p>
    </div>
  );
}

export default App;