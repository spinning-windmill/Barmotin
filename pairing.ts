import { Player, Pair, Round } from './type';

export function calculatePlayerScore(playerId: number | null, rounds: Round[]): number {
  let score = 0;
  rounds.forEach(round => {
    round.pairs.forEach(pair => {
      if (pair.player1Id === playerId && pair.player2Id === null) {
        score += 1;
      } else if (pair.player1Id === playerId && pair.result) {
        if (pair.result === '1-0') score += 1;
        else if (pair.result === '0.5-0.5') score += 0.5;
      } else if (pair.player2Id === playerId && pair.result) {
        if (pair.result === '0-1') score += 1;
        else if (pair.result === '0.5-0.5') score += 0.5;
      }
    });
  });
  return score;
};

export const getPlayedOpponents = (playerId: number, rounds: Round[]): Set<number> => {
  const opponents = new Set<number>();
  rounds.forEach(round => {
    round.pairs.forEach(pair => {
      if (pair.player1Id === playerId && pair.player2Id !== null) {
        opponents.add(pair.player2Id);
      }
      if (pair.player2Id === playerId && pair.player1Id !== null) {
        opponents.add(pair.player1Id);
      }
    });
  });
  return opponents;
};

export const generateFirstRound = (players: Player[]): Pair[] => {
  const sorted = [...players].sort((a, b) => b.rating - a.rating);
  const pairs: Pair[] = [];

  const hasBye = sorted.length % 2 !== 0;
  const playersToPair = hasBye ? sorted.slice(0, -1) : sorted;

  for (let i = 0; i < playersToPair.length; i += 2) {
    pairs.push({
      player1Id: playersToPair[i].id,
      player2Id: playersToPair[i + 1].id,
      result: null,
    });
  }

  if (hasBye) {
    pairs.push({
      player1Id: sorted[sorted.length - 1].id,
      player2Id: null,
      result: null,
    });
  }

  return pairs;
};