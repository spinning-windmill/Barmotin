import React, { useState } from 'react';
import { Player, Pair, Round } from './type';
import './css/RoundResults.css';
import { areAllNonByeResultsFilled, getPlayerName, getRoundSummary, prepareFinalResults } from './HelperRoundResults';

interface Props {
  round: number;
  pairs: Pair[];
  allRounds: Round[];
  players: Player[];
  onSave: (results: string[]) => void;
  onEditRound: (roundNumber: number) => void;
  onReset: () => void;
}

export default function RoundResults({
  round,
  pairs,
  allRounds,
  players,
  onSave,
  onEditRound,
  onReset,
}: Props) {
  const [results, setResults] = useState<string[]>(pairs.map(() => ''));

  function handleChange(index: number, value: string) {
    const updated = [...results];
    updated[index] = value;
    setResults(updated);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!areAllNonByeResultsFilled(pairs, results)) {
      alert('Введите результаты всех пар');
      return;
    }
    const finalResults = prepareFinalResults(pairs, results);
    onSave(finalResults);
  }

  return (
    <div className="round-results-container">
      <div className="rounds-history">
        <h3>История туров</h3>
        <ul>
          {allRounds.map((rnd, idx) => (
            <li
              key={idx}
              className={rnd.round === round ? 'current-round' : ''}
              onClick={() => onEditRound(rnd.round)}
            >
              Тур {rnd.round}
              <div className="round-summary">{getRoundSummary(rnd, players)}</div>
            </li>
          ))}
        </ul>
        <button onClick={onReset} className="reset-button">Сбросить все результаты</button>
      </div>

      <div className="round-results-form">
        <h2>Тур {round} – ввод результатов</h2>
        <form onSubmit={handleSubmit}>
          {pairs.map((pair, idx) => {
            const isBye = pair.player2Id === null;
            return (
              <div key={idx} className="result-row">
                <div className="players-names">
                  {getPlayerName(pair.player1Id, players)} – {isBye ? 'Выходной' : getPlayerName(pair.player2Id, players)}
                </div>
                {isBye ? (
                  <span>Победа</span>
                ) : (
                  <select
                    value={results[idx] || ''}
                    onChange={(e) => handleChange(idx, e.target.value)}
                    className="result-select"
                  >
                    <option value="">Выберите результат</option>
                    <option value="1-0">1-0</option>
                    <option value="0-1">0-1</option>
                    <option value="0.5-0.5">½-½</option>
                  </select>
                )}
              </div>
            );
          })}
          <button type="submit" className="save-button">Сохранить и продолжить</button>
        </form>
      </div>
    </div>
  );
}