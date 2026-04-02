import { calculatePlayerScore } from "./pairing";
import { Player, Round } from "./type";

interface Props {
    player: Player;
    players: Player[];
    rounds: Round[];
    onClose: () => void;
  }
  
export function getPlayerColor(pair: any, playerId: number): string {
  if (pair.player2Id === null) return 'выходной';
  if (pair.player1Id === playerId) return 'белые';
  return 'чёрные';
}

export function getOpponentName(opponentId: number | null, players: Player[]): string {
  if (opponentId === null) return 'Выходной';
  const opp = players.find(p => p.id === opponentId);
  return opp ? `${opp.firstName} ${opp.lastName}` : 'Неизвестно';
}

export function formatResult(result: string | null, playerId: number, pair: any): string {
  if (!result) return 'не сыграно';
  if (result === '1-0') return playerId === pair.player1Id ? '1-0' : '0-1';
  if (result === '0-1') return playerId === pair.player1Id ? '0-1' : '1-0';
  if (result === '0.5-0.5') return '½-½';
  return '?';
}

export function calculateBuchholz(playerId: number, rounds: Round[]): number {
  let sum = 0;
  rounds.forEach(round => {
    round.pairs.forEach(pair => {
      if (pair.player1Id === playerId && pair.result) {
        sum += calculatePlayerScore(pair.player2Id, rounds);
      } else if (pair.player2Id === playerId && pair.result) {
        sum += calculatePlayerScore(pair.player1Id, rounds);
      }
    });
  });
  return sum;
}

export function buildPlayerGames(player: Player, players: Player[], rounds: Round[]) {
  const games: { round: number; opponent: string; color: string; result: string }[] = [];

  rounds.forEach(round => {
    round.pairs.forEach(pair => {
      const isPlayerParticipant = pair.player1Id === player.id || pair.player2Id === player.id;
      if (!isPlayerParticipant) return;

      if (pair.player2Id === null) {
        if (pair.player1Id === player.id) {
          games.push({
            round: round.round,
            opponent: 'Выходной',
            color: 'выходной',
            result: '1-0',
          });
        }
        return;
      }

      const opponentId = pair.player1Id === player.id ? pair.player2Id : pair.player1Id;
      const color = getPlayerColor(pair, player.id);
      const resultDisplay = formatResult(pair.result, player.id, pair);
      games.push({
        round: round.round,
        opponent: getOpponentName(opponentId, players),
        color,
        result: resultDisplay,
      });
    });
  });

  games.sort((a, b) => a.round - b.round);
  return games;
}
