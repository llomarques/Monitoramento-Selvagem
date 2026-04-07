// AnimalCard.tsx
import React from 'react';
import styles from './AnimalCard.module.css';

interface AnimalCardProps {
  name: string;     
  species: string;    
  isDangerous: boolean; 
}

const AnimalCard: React.FC<AnimalCardProps> = ({ name, species, isDangerous }) => {
  return (
    <div className={`${styles.card} ${isDangerous ? styles.dangerCard : ''}`}>
     
      <h2 className={styles.animalName}>{name}</h2>

      <p className={styles.species}>{species}</p>

      <hr className={styles.divider} />
      {isDangerous ? (
        <span className={styles.statusDanger}>
          Status: Alerta Máximo 🐅
        </span>
      ) : (
        <span className={styles.statusSafe}>
          Status: Tranquilo e Amigável 🦦
        </span>
      )}
    </div>
  );
};

export default AnimalCard;