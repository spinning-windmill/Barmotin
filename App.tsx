import React, { useState, useEffect } from 'react';
import './css/App.css';
import { generateFirstRound } from './pairing';
import ParticipantsInput from './ParticipantsInput';
import TournamentSetup from './TournamentSetup';
import PairingsView from './PairingsView';
import RoundResults from './RoundResults';
import StandingsTable from './StandingsTable';
import { Player, Round, TournamentSettings } from './type';
import chessIcon from './images/icon.avif';
import { generateNextRound } from './generateNextRound';
import { loadInitialState, saveStateToStorage, Step } from './HelperApp';


export default function App() {
  const [step, setStep] = useState<Step>('setup');
  const [settings, setSettings] = useState<TournamentSettings>({ numPlayers: 0, numRounds: 0 });
  const [players, setPlayers] = useState<Player[]>([]);
  const [rounds, setRounds] = useState<Round[]>([]);
  const [currentRound, setCurrentRound] = useState<number>(0);
  const [isStandingsModalOpen, setIsStandingsModalOpen] = useState(false);

  useEffect(() => {
    const saved = loadInitialState();
    if (saved) {
      setStep(saved.step);
      setSettings(saved.settings);
      setPlayers(saved.players);
      setRounds(saved.rounds);
      setCurrentRound(saved.currentRound);
    }
  }, []);

  useEffect(() => {
    saveStateToStorage(step, settings, players, rounds, currentRound);
  }, [step, settings, players, rounds, currentRound]);

  function goToParticipants(newSettings: TournamentSettings) {
    setSettings(newSettings);
    setStep('participants');
  }

  function goToPairings(playersList: Player[]) {
    setPlayers(playersList);
    setCurrentRound(1);
    const firstRoundPairs = generateFirstRound(playersList);
    setRounds([{ round: 1, pairs: firstRoundPairs }]);
    setStep('pairings');
  }

  function goToResults() {
    setStep('results');
  }

  function saveRoundResults(results: string[]) {
    const updatedRounds = [...rounds];
    const roundIndex = currentRound - 1;
    updatedRounds[roundIndex].pairs = updatedRounds[roundIndex].pairs.map((pair, idx) => ({
      ...pair,
      result: results[idx],
    }));
    setRounds(updatedRounds);

    if (currentRound < settings.numRounds) {
      const nextRoundPairs = generateNextRound(players, updatedRounds, currentRound + 1);
      setRounds([...updatedRounds, { round: currentRound + 1, pairs: nextRoundPairs }]);
      setCurrentRound(currentRound + 1);
      setStep('pairings');
    } else {
      setStep('standings');
    }
  }

  function resetResults() {
    if (players.length === 0) return;
    const firstRoundPairs = generateFirstRound(players);
    setRounds([{ round: 1, pairs: firstRoundPairs }]);
    setCurrentRound(1);
    setStep('pairings');
  }

  function editRound(roundNumber: number) {
    setCurrentRound(roundNumber);
    setStep('results');
  }

  function resetTournament() {
    setStep('setup');
    setSettings({ numPlayers: 0, numRounds: 0 });
    setPlayers([]);
    setRounds([]);
    setCurrentRound(0);
    localStorage.removeItem('tournamentState');
  }

  const showTableButton = players.length > 0 && step !== 'standings';

  return (
    <div className="App" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img
            src={chessIcon}
            alt="Chess tournament"
            style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover' }}
          />
          <h1 style={{ margin: 0 }}>Шахматный турнир</h1>
        </div>
        {showTableButton && (
          <button onClick={() => setIsStandingsModalOpen(true)}>Таблица</button>
        )}
      </div>
      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{ flex: 2 }}>
          {step === 'setup' && <TournamentSetup onNext={goToParticipants} />}
          {step === 'participants' && (
            <ParticipantsInput numPlayers={settings.numPlayers} onNext={goToPairings} />
          )}
          {step === 'pairings' && currentRound > 0 && (
            <PairingsView
              round={currentRound}
              pairs={rounds[currentRound - 1]?.pairs}
              players={players}
              onNext={goToResults}
            />
          )}
          {step === 'results' && currentRound > 0 && (
            <RoundResults
              round={currentRound}
              pairs={rounds[currentRound - 1]?.pairs}
              allRounds={rounds}
              players={players}
              onSave={saveRoundResults}
              onEditRound={editRound}
              onReset={resetResults}
            />
          )}
          {step === 'standings' && (
            <StandingsTable
              players={players}
              rounds={rounds}
              onNewTournament={resetTournament}
            />
          )}
        </div>
      </div>

      {isStandingsModalOpen && (
        <div className="modal-overlay" onClick={() => setIsStandingsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsStandingsModalOpen(false)}>×</button>
            <StandingsTable players={players} rounds={rounds} showNewTournamentButton={false} />
          </div>
        </div>
      )}
    </div>
  );
}