import { Player, Pair, Round } from './type';

interface Props {
  round: number;
  pairs: Pair[];
  allRounds: Round[];
  players: Player[];
  onSave: (results: string[]) => void;
  onEditRound: (roundNumber: number) => void;
  onReset: () => void;
}

export function getPlayerName(id: number | null, players: Player[]): string {
  if (id === null) return 'Выходной (bye)';
  const player = players.find(p => p.id === id);
  return player ? `${player.firstName} ${player.lastName}` : 'Неизвестно';
}

export function areAllNonByeResultsFilled(pairs: Pair[], results: string[]): boolean {
  return pairs.every((pair, idx) => {
    if (pair.player2Id !== null) {
      return results[idx] !== '';
    }
    return true;
  });
}

export function prepareFinalResults(pairs: Pair[], results: string[]): string[] {
  return results.map((res, idx) => {
    if (pairs[idx].player2Id === null) return '1-0';
    return res;
  });
}

export function getRoundSummary(rnd: Round, players: Player[]): string {
  return rnd.pairs.map(pair => {
    const p1 = getPlayerName(pair.player1Id, players);
    const p2 = getPlayerName(pair.player2Id, players);
    const res = pair.result || '?';
    return `${p1} - ${p2} : ${res}`;
  }).join('; ');
}
