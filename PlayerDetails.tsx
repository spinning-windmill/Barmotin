import React from 'react';
import { Player, Round } from './type';
import { calculatePlayerScore } from './pairing';
import { buildPlayerGames, calculateBuchholz } from './HelperPlayerDetails';

interface Props {
  player: Player;
  players: Player[];
  rounds: Round[];
  onClose: () => void;
}

export default function PlayerDetails({ player, players, rounds, onClose }: Props) {
  const playerGames = buildPlayerGames(player, players, rounds);
  const totalScore = calculatePlayerScore(player.id, rounds);
  const buchholz = calculateBuchholz(player.id, rounds);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{player.firstName} {player.lastName}</h2>
        <p><strong>Рейтинг:</strong> {player.rating}</p>
        <p><strong>Итоговые очки:</strong> {totalScore}</p>
        <p><strong>Коэффициент Бухгольца:</strong> {buchholz.toFixed(1)}</p>

        <h3>Сыгранные партии</h3>
        {playerGames.length === 0 ? (
          <p>Нет сыгранных партий</p>
        ) : (
          <table className="player-games-table">
            <thead>
              <tr>
                <th>Тур</th>
                <th>Соперник</th>
                <th>Цвет</th>
                <th>Результат</th>
              </tr>
            </thead>
            <tbody>
              {playerGames.map((game, idx) => (
                <tr key={idx}>
                   <td>{game.round}</td>
                   <td>{game.opponent}</td>
                   <td>{game.color}</td>
                   <td>{game.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <button onClick={onClose}>Закрыть</button>
      </div>
    </div>
  );
}