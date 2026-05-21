export interface ArcadeMachine {
  id: string;
  name: string;
  game: string;
  tokensRequired: number;
  status: string;
  maintenance: boolean;
}