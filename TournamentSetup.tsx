import React, { useState } from 'react';
import { TournamentSettings } from './type';

interface Props {
  onNext: (settings: TournamentSettings) => void;
}

const TournamentSetup: React.FC<Props> = ({ onNext }) => {
  const [numPlayers, setNumPlayers] = useState<number>(0);
  const [numRounds, setNumRounds] = useState<number>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (numRounds > numPlayers) {
      alert('Количество туров не может превышать количество участников');
      return;
    }
    onNext({ numPlayers, numRounds });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Настройки турнира</h2>
      <div>
        <label>
          Количество участников:
          <input
            type="number"
            value={numPlayers}
            onChange={(e) => setNumPlayers(parseInt(e.target.value) || 2)}
          />
        </label>
      </div>
      <div>
        <label>
          Количество туров:
          <input
            type="number"
            min="1"
            value={numRounds}
            onChange={(e) => setNumRounds(parseInt(e.target.value) || 1)}
          />
        </label>
      </div>
      <button type="submit">Далее</button>
    </form>
  );
};

export default TournamentSetup;