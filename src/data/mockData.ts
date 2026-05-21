import { ArcadeMachine } from '../types';

export const arcadeMachines: ArcadeMachine[] = [
  {
    id: '1',
    name: 'Neo Arcade',
    game: 'Street Fighter II',
    tokensRequired: 2,
    status: 'Disponible',
    maintenance: false,
  },
  {
    id: '2',
    name: 'Retro Blast',
    game: 'Pac-Man',
    tokensRequired: 1,
    status: 'Ocupada',
    maintenance: false,
  },
  {
    id: '3',
    name: 'Galaxy Racer',
    game: 'Mario Kart Arcade',
    tokensRequired: 3,
    status: 'Mantenimiento',
    maintenance: true,
  },
  {
    id: '4',
    name: 'Power Combat',
    game: 'Tekken 7',
    tokensRequired: 2,
    status: 'Disponible',
    maintenance: false,
  },
];