import { calculatePlayerScore, getPlayedOpponents } from "./pairing";
import { Pair, Player, Round } from "./type";

export function generateNextRound(players: Player[], rounds: Round[], nextRoundNumber: number): Pair[] {
    const playersWithScores = players.map(p => ({
      ...p,
      score: calculatePlayerScore(p.id, rounds),
      hasBye: rounds.some(round => round.pairs.some(pair => 
        (pair.player1Id === p.id && pair.player2Id === null) ||
        (pair.player2Id === p.id && pair.player1Id === null)
      )),
    }));
  
    playersWithScores.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.rating - a.rating;
    });
  
    const paired = new Set<number>();
    const newPairs: Pair[] = [];
  
    const unpairedCount = playersWithScores.length - paired.size;
    const needBye = unpairedCount % 2 !== 0;
  
    if (needBye) {
      let byePlayer = null;
      for (let i = playersWithScores.length - 1; i >= 0; i--) {
        if (!paired.has(playersWithScores[i].id) && !playersWithScores[i].hasBye) {
          byePlayer = playersWithScores[i];
          break;
        }
      }
      if (byePlayer) {
        newPairs.push({
          player1Id: byePlayer.id,
          player2Id: null,
          result: null,
        });
        paired.add(byePlayer.id);
      } else {
        for (let i = playersWithScores.length - 1; i >= 0; i--) {
          if (!paired.has(playersWithScores[i].id)) {
            newPairs.push({
              player1Id: playersWithScores[i].id,
              player2Id: null,
              result: null,
            });
            paired.add(playersWithScores[i].id);
            break;
          }
        }
      }
    }
  
    const remainingPlayers = playersWithScores.filter(p => !paired.has(p.id));
  
    for (let i = 0; i < remainingPlayers.length; i++) {
      if (paired.has(remainingPlayers[i].id)) continue;
  
      let found = false;
      for (let j = i + 1; j < remainingPlayers.length; j++) {
        if (paired.has(remainingPlayers[j].id)) continue;
  
        const opponentId = remainingPlayers[j].id;
        const played = getPlayedOpponents(remainingPlayers[i].id, rounds);
  
        if (!played.has(opponentId)) {
          newPairs.push({
            player1Id: remainingPlayers[i].id,
            player2Id: opponentId,
            result: null,
          });
          paired.add(remainingPlayers[i].id);
          paired.add(opponentId);
          found = true;
          break;
        }
      }
  
      if (!found) {
        for (let j = i + 1; j < remainingPlayers.length; j++) {
          if (!paired.has(remainingPlayers[j].id)) {
            newPairs.push({
              player1Id: remainingPlayers[i].id,
              player2Id: remainingPlayers[j].id,
              result: null,
            });
            paired.add(remainingPlayers[i].id);
            paired.add(remainingPlayers[j].id);
            break;
          }
        }
      }
    }
  
    return newPairs;
  };