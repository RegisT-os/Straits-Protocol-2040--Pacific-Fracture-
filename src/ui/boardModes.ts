export type BoardMode = 'map' | 'fronts' | 'military' | 'campaigns' | 'intelligence' | 'dispatches';

export const BOARD_MODES: { id: BoardMode; label: string }[] = [
  { id: 'map', label: 'Strategic Map' },
  { id: 'dispatches', label: 'Dispatches' },
  { id: 'fronts', label: 'War Fronts' },
  { id: 'military', label: 'Military' },
  { id: 'campaigns', label: 'Campaigns' },
  { id: 'intelligence', label: 'Intelligence' },
];
