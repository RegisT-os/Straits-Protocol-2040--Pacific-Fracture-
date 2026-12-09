import type { EventDef, GameState, MetricDelta } from '../types/gameTypes';

interface Decision {
  id: string;
  label: string;
  description: string;
  metricEffects: MetricDelta;
  report: string;
}

interface Route extends Decision {
  review: string;
  question: string;
  settlements: Decision[];
}

interface Dossier {
  id: string;
  title: string;
  brief: string;
  routes: Route[];
}

export const DOSSIERS: Dossier[] = [
  {
    id: 'cold-chain', title: 'The Last Cold Berth',
    brief: 'A shipment of insulin and the island fleet\'s food catch need the same refrigerated berth. Both will spoil before the next tide.',
    routes: [
      {
        id: 'reserve', label: 'Reserve the berth for clinics', description: 'Guarantee the insulin shipment. Pay crews for the catch they lose.',
        metricEffects: { institutionalTrust: 4, financialContinuity: -3 }, report: 'Every vial landed cold. Fishers came home with compensation forms instead of a catch.',
        review: 'The empty auction hall', question: 'The crews got their cheques. The ice sellers and auction porters did not. Who belongs on the next relief list?',
        settlements: [
          { id: 'wages', label: 'Cover the whole quay', description: 'Extend wage cover to casual workers.', metricEffects: { financialContinuity: -2, institutionalTrust: 4 }, report: 'The quay register now counts the people who carry the boxes, not just the people who own the boats.' },
          { id: 'shares', label: 'Offer cold-store shares', description: 'Put the porters on the board of a shared ice house. The next landing will be slower.', metricEffects: { sovereignty: 3, maritimeControl: -2 }, report: 'Auction porters hold a permanent vote on who gets ice when the next ship comes in.' },
        ],
      },
      {
        id: 'relay', label: 'Split the load across small boats', description: 'Keep the market open. Dispatchers must account for every handoff.',
        metricEffects: { maritimeControl: 3, mentalLoad: 3 }, report: 'Fish went to auction. Nurses met the insulin boats with thermometers and clipboards.',
        review: 'The missing temperature slip', question: 'One clinic received cold vials without a temperature record. Its nurse wants the relay to work. She will not sign a blank form.',
        settlements: [
          { id: 'replace', label: 'Replace the unverified crate', description: 'Pay for a replacement and publish the break in custody.', metricEffects: { publicReality: 4, financialContinuity: -2 }, report: 'The blank line stayed in the public ledger. The clinic got a fresh crate and kept its trust in the relay.' },
          { id: 'pool', label: 'Borrow stock from sister clinics', description: 'Share verified supplies until the crate can be checked. Coordinators take the extra shifts.', metricEffects: { aseanCohesion: 3, personalStamina: -2 }, report: 'The suspect crate stayed sealed. A standing clinic exchange grew out of the borrowed stock.' },
        ],
      },
    ],
  },
  {
    id: 'radio', title: 'A Sky Without Clocks',
    brief: 'Island clinics have working radios but no reliable shared clock. Two ferries have already missed their patient transfers.',
    routes: [
      {
        id: 'bells', label: 'Put the harbours on bell time', description: 'Let each harbour call its own transfer windows. Regional dispatch loses some visibility.',
        metricEffects: { institutionalTrust: 3, maritimeControl: -2 }, report: 'At first light each harbour rang its own bell. For the first time all week, the patients and ferries met.',
        review: 'Two harbours, one ferry', question: 'Both harbours have promised the same ferry a morning berth. Neither bell keeper is wrong.',
        settlements: [
          { id: 'tide', label: 'Publish a rotating tide roster', description: 'Alternate priority and pay for an extra overnight crew.', metricEffects: { maritimeControl: 4, financialContinuity: -2 }, report: 'Neither harbour owns first light. The painted roster still hangs beside both bells.' },
          { id: 'ward', label: 'Give the wards the deciding vote', description: 'Let nurses allocate the crossing by need, even if cargo waits.', metricEffects: { institutionalTrust: 4, maritimeControl: -2 }, report: 'A nurse, not a harbourmaster, now calls the first crossing on a scarce morning.' },
        ],
      },
      {
        id: 'lease', label: 'Lease a regional timing signal', description: 'Restore a common timetable quickly, at the cost of more external leverage.',
        metricEffects: { orbitalAccess: 4, alignmentPressure: 3 }, report: 'The clocks agreed again. The lease had six weeks of introductory pricing.',
        review: 'The renewal clause', question: 'The provider offers a cheaper renewal if it gets exclusive rights. Three neighbouring ferry services want to bargain together.',
        settlements: [
          { id: 'group', label: 'Negotiate as a buying group', description: 'Share bargaining power. Cover the neighbours\' bridge fees.', metricEffects: { aseanCohesion: 4, financialContinuity: -2 }, report: 'Four ferry services signed one non-exclusive lease. None could have obtained those terms alone.' },
          { id: 'exit', label: 'Buy out the exclusivity clause', description: 'Keep the clock and the right to switch, at a premium.', metricEffects: { sovereignty: 4, financialContinuity: -3 }, report: 'The network kept its signal. The line granting exclusive rights is crossed out in every copy.' },
        ],
      },
    ],
  },
  {
    id: 'payroll', title: 'Friday Without Payday',
    brief: 'The ferry payroll clears on paper, but crews cannot draw their wages. On Monday the school crossings stop unless somebody honours Friday\'s pay.',
    routes: [
      {
        id: 'scrip', label: 'Issue market vouchers', description: 'Get groceries to crews tonight. Merchants must wait for cash.',
        metricEffects: { institutionalTrust: 4, financialContinuity: -2 }, report: 'Crews ate on Friday. Stallholders pinned the vouchers above their tills.',
        review: 'The wall of paper', question: 'Large grocers can wait another month. The smallest stalls cannot afford another delivery.',
        settlements: [
          { id: 'stalls', label: 'Redeem the smallest claims first', description: 'Keep independent stalls trading; absorb the immediate cash cost.', metricEffects: { institutionalTrust: 4, financialContinuity: -2 }, report: 'The fruit seller was first in the redemption queue. Small claims now have a place ahead of the chains.' },
          { id: 'dues', label: 'Accept vouchers for port dues', description: 'Give traders a use for the paper, at the expense of the harbour budget.', metricEffects: { financialContinuity: 3, maritimeControl: -2 }, report: 'The vouchers bought berth time. What began as an IOU became a local clearing arrangement.' },
        ],
      },
      {
        id: 'advance', label: 'Ask ferry cooperatives to advance wages', description: 'Keep payroll in cash. Crews dip into their maintenance reserves.',
        metricEffects: { financialContinuity: 3, maritimeControl: -2 }, report: 'Friday wages arrived as cash. On the slipway, the replacement pump stayed in its crate.',
        review: 'The boat on blocks', question: 'Payroll finally cleared. The cooperative can pay for the pump or pay back the families who lent their savings, but not both.',
        settlements: [
          { id: 'repair', label: 'Refit the ferry first', description: 'Restore crossings. Ask the families to accept a dated repayment plan.', metricEffects: { maritimeControl: 4, institutionalTrust: -2 }, report: 'The morning crossing returned. The repayment calendar is posted beside the timetable.' },
          { id: 'refund', label: 'Repay families and share a ferry', description: 'Borrow a neighbouring route\'s spare boat and coordinate shorter shifts.', metricEffects: { aseanCohesion: 4, mentalLoad: 2 }, report: 'Every family was repaid. Two cooperatives now share a relief ferry and its running costs.' },
        ],
      },
    ],
  },
];

const openingId = (d: Dossier) => 'dossier-' + d.id;
const routeKey = (d: Dossier, r: Route) => openingId(d) + '-' + r.id;
export const REVIEW_WEEK = 6;

// These are registered for choice resolution and save/load, never for the random event pool.
export const DOSSIER_EVENTS: EventDef[] = DOSSIERS.flatMap(d => [
  { id: openingId(d), title: d.title, description: d.brief, choices: d.routes.map(r => ({
    id: r.id, label: r.label, description: r.description, metricEffects: r.metricEffects, report: r.report, flagsAdded: [routeKey(d, r)],
  })) },
  ...d.routes.map(r => ({
    id: routeKey(d, r), title: r.review, description: r.question,
    choices: r.settlements.map(s => ({ ...s, flagsAdded: [routeKey(d, r) + '-' + s.id] })),
  })),
].map(e => ({ ...e, phases: [1] as [1], weight: 0, once: true })));

export function dossierProgress(state: GameState) {
  const dossier = DOSSIERS.find(d => state.firedEvents.includes(openingId(d)));
  if (!dossier) return null;
  const route = dossier.routes.find(r => state.flags.includes(routeKey(dossier, r)));
  const settlement = route?.settlements.find(s => state.flags.includes(routeKey(dossier, route) + '-' + s.id));
  return { dossier, route, settlement, reviewId: route && routeKey(dossier, route) };
}

export function openingFor(id: string) {
  const dossier = DOSSIERS.find(d => d.id === id);
  return dossier && DOSSIER_EVENTS.find(e => e.id === openingId(dossier));
}
