import { Player, Round, TournamentSettings } from "./type";

export type Step = 'setup' | 'participants' | 'pairings' | 'results' | 'standings';

export function loadInitialState() {
  const savedState = localStorage.getItem('tournamentState');
  if (!savedState) return null;
  try {
    const parsed = JSON.parse(savedState);
    if (!parsed.step || !['setup', 'participants', 'pairings', 'results', 'standings'].includes(parsed.step)) {
      return null;
    }
    return parsed;
  } catch (error) {
    console.error('Ошибка загрузки состояния из localStorage:', error);
    return null;
  }
}

export function saveStateToStorage(step: Step, settings: TournamentSettings, players: Player[], rounds: Round[], currentRound: number) {
  const stateToSave = { step, settings, players, rounds, currentRound };
  localStorage.setItem('tournamentState', JSON.stringify(stateToSave));
}