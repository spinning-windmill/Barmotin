import React from 'react';
import { Player, Pair } from './type';

interface Props {
  round: number;
  pairs: Pair[];
  players: Player[];
  onNext: () => void;
}

const PairingsView: React.FC<Props> = ({ round, pairs, players, onNext }) => {
  const getPlayerName = (id: number | null): string => {
    if (id === null) return 'Выходной (bye)';
    const player = players.find(p => p.id === id);
    return player ? `${player.firstName} ${player.lastName}` : 'Неизвестно';
  };

  return (
    <div>
      <h2>Тур {round}</h2>
      <h3>Пары:</h3>
      <ul>
        {pairs.map((pair, idx) => (
          <li key={idx}>
            {getPlayerName(pair.player1Id)} – {getPlayerName(pair.player2Id)}
          </li>
        ))}
      </ul>
      <button onClick={onNext}>Ввести результаты</button>
    </div>
  );
};

export default PairingsView;