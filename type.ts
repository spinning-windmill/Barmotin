export interface Player {
    id: number;
    firstName: string;
    lastName: string;
    rating: number;
  }
  
  export interface Pair {
    player1Id: number;
    player2Id: number | null;  
    result: string | null;
  }
  
  export interface Round {
    round: number;
    pairs: Pair[];
  }
  
  export interface TournamentSettings {
    numPlayers: number;
    numRounds: number;
  }
  
  export interface PlayerStanding extends Player {
    score: number;
    buchholz: number;
  }