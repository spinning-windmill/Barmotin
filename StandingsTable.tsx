import { useState } from 'react';
import { Player, Round, PlayerStanding } from './type';
import { calculatePlayerScore } from './pairing';
import PlayerDetails from './PlayerDetails';
import trophyIcon from './images/i.webp';
import { calculateBuchholz } from './HelperPlayerDetails';

interface Props {
  players: Player[];
  rounds: Round[];
  onNewTournament?: () => void;
  showNewTournamentButton?: boolean;
}

export default function StandingsTable({
  players,
  rounds,
  onNewTournament,
  showNewTournamentButton = true,
}: Props) {
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  const standings: PlayerStanding[] = players.map(player => {
    const score = calculatePlayerScore(player.id, rounds);
    const buchholz = calculateBuchholz(player.id, rounds);
    return { ...player, score, buchholz };
  });

  standings.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.buchholz !== a.buchholz) return b.buchholz - a.buchholz;
    return b.rating - a.rating;
  });

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '15px' }}>
        <img src={trophyIcon} alt="Trophy" style={{ width: '40px', height: '40px' }} />
        <h2 style={{ margin: 0 }}>Итоговая таблица</h2>
      </div>
      <table border={1} cellPadding={5}>
        <thead>
          <tr>
            <th>Место</th>
            <th>Имя</th>
            <th>Фамилия</th>
            <th>Рейтинг</th>
            <th>Очки</th>
            <th>Бухгольц</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((player, index) => (
            <tr
              key={player.id}
              onClick={() => setSelectedPlayer(player)}
              style={{ cursor: 'pointer' }}
            >
              <td>{index + 1}</td>
              <td>{player.firstName}</td>
              <td>{player.lastName}</td>
              <td>{player.rating}</td>
              <td>{player.score}</td>
              <td>{player.buchholz.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {showNewTournamentButton && onNewTournament && (
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button onClick={onNewTournament}>Новый турнир</button>
        </div>
      )}

      {selectedPlayer && (
        <PlayerDetails
          player={selectedPlayer}
          players={players}
          rounds={rounds}
          onClose={() => setSelectedPlayer(null)}
        />
      )}
    </div>
  );
}