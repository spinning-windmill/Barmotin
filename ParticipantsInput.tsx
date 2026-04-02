import React, { useState } from 'react';
import { Player } from './type';
import './css/ParticipantsInput.css';

interface Props {
  numPlayers: number;
  onNext: (players: Player[]) => void;
}

export default function ParticipantsInput({ numPlayers, onNext }: Props) {
  const [players, setPlayers] = useState<Player[]>(
    Array.from({ length: numPlayers }, (_, i) => ({
      id: i + 1,
      firstName: '',
      lastName: '',
      rating: 0,
    }))
  );

  const handleChange = (index: number, field: keyof Player, value: string | number) => {
    const updated = [...players];
    updated[index] = { ...updated[index], [field]: value };
    setPlayers(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = players.every(p => p.firstName.trim() && p.lastName.trim() && p.rating > 0);
    if (!isValid) {
      alert('Заполните все поля корректно');
      return;
    }
    onNext(players);
  };

  return (
    <div className="participants-input">
      <form onSubmit={handleSubmit}>
        <h2>Ввод участников</h2>
        {players.map((player, idx) => (
          <div key={player.id} className="player-row">
            <input
              type="text"
              placeholder="Имя"
              value={player.firstName}
              onChange={(e) => handleChange(idx, 'firstName', e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Фамилия"
              value={player.lastName}
              onChange={(e) => handleChange(idx, 'lastName', e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Рейтинг"
              value={player.rating}
              onChange={(e) => handleChange(idx, 'rating', parseInt(e.target.value) || 0)}
              min="0"
              required
            />
          </div>
        ))}
        <button type="submit">Далее → жеребьёвка 1 тура</button>
      </form>
    </div>
  );
}