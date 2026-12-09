import type { EventChoice, EventDef, GameState, MetricDelta, PhaseId, WarFrontId } from '../types/gameTypes';

type Dispatch = EventDef & {
  week: number;
  desk: string;
  phase: PhaseId;
  choices: EventChoice[];
  alternateFor?: string;
  breakingFront?: WarFrontId;
};

function order(id: string, label: string, description: string, metricEffects: MetricDelta,
  report: string, title: string, consequence: string, later: MetricDelta): EventChoice {
  return { id, label, description, metricEffects, report, flagsAdded: ['order-' + id],
    schedules: [{ id: 'dispatch-' + id, delayWeeks: 3, title, description: consequence, metricEffects: later }] };
}

function dispatch(week: number, phase: PhaseId, id: string, desk: string, title: string, description: string,
  choices: EventChoice[], alternateFor?: string, breakingFront?: WarFrontId): Dispatch {
  return { week, phase, id: 'dispatch-' + id, desk, title, description, choices, alternateFor, breakingFront, phases: [phase], once: true, weight: 0 };
}

// Most-specific edition first; every sitting also has an unconditional edition.
export const DISPATCHES = [
  dispatch(20, 2, 'uninsured', 'Shipping exchange', 'The uninsured crossing',
    'War-risk cover expires at midnight. The flour is on the quay, the bakeries have two days of stock, and three captains refuse to sail uninsured.', [
      order('mutual', 'Underwrite a mutual fund', 'Crews and treasury share losses. Put public money behind the first crossing.',
        { financialContinuity: -3, institutionalTrust: 3 }, 'The captains countersigned a single pool of cover.',
        'First premiums received', 'Other cooperatives joined the pool after the flour arrived.', { financialContinuity: 2 }),
      order('waivers', 'Buy single-voyage cover', 'Accept the outside insurer\'s terms for cargo already booked.',
        { maritimeControl: 3, alignmentPressure: 2 }, 'The insured flour ships sailed on the morning tide.',
        'The renewal premium', 'The broker honoured the crossings but repriced the next month.', { financialContinuity: -1 }),
      order('mills', 'Purchase inland stocks', 'Keep bread on the shelves without underwriting sea traffic.',
        { sovereignty: 2, financialContinuity: -2 }, 'District mills opened their reserve bins.',
        'Mills take new orders', 'Local bakeries kept the inland suppliers on their books.', { institutionalTrust: 2 }),
    ]),
  dispatch(44, 3, 'silent-islands', 'Island services', 'The islands go off air',
    'An orbital outage silences the afternoon service bulletin. Clinics, ferry agents and families are all listening for news on different frequencies.', [
      order('relay', 'Fund a public relay', 'Give island stations paid airtime and a public record of each bulletin.',
        { financialContinuity: -2, publicReality: 3 }, 'The first bulletin was read by six different island presenters.',
        'Notices reach the outer islands', 'Local volunteers translated the bulletins for evening rebroadcast.', { institutionalTrust: 2 }),
      order('lease-band', 'Lease commercial airtime', 'Bring service back tonight using a single outside provider.',
        { orbitalAccess: 3, alignmentPressure: 2 }, 'A single carrier put the ferries and clinics back on air.',
        'Service credit issued', 'The carrier credited the first interrupted night.', { financialContinuity: 1 }),
      order('paper', 'Send printed tide sheets', 'Keep a verifiable paper timetable at every working harbour.',
        { publicReality: 2, personalStamina: -2 }, 'Harbourmasters read the notices aloud at the evening landing.',
        'A timetable that travels', 'Returning boats carried corrected sheets to smaller landings.', { maritimeControl: 2 }),
    ]),
  dispatch(65, 4, 'claims', 'Claims commission', 'The first claim on the pool',
    'The flour ships made it through. Now your mutual fund faces its first loss: deckhands were promised compensation, but the policy names only vessel owners.', [
      order('amend', 'Extend cover to crews', 'Pay the families now and rewrite the policy.', { financialContinuity: -3, institutionalTrust: 4 },
        'The first cheques went to deckhands.', 'Crew subscriptions rise', 'More crews signed on after the first family received payment.', { maritimeControl: 2 }),
      order('assess', 'Convene a joint claims bench', 'Give crews and owners equal representation. Both must wait for the hearing.', { aseanCohesion: 3, mentalLoad: 2 },
        'The hearing opened on the quay.', 'A public claims standard', 'Ports adopted the ruling as a common compensation standard.', { publicReality: 2 }),
    ], 'order-mutual'),
  dispatch(65, 4, 'exchange', 'Ceasefire commission', 'A passenger list for the truce',
    'With the Pacific front breaking, both shores accept a temporary civilian exchange. Hundreds of separated families have no original papers. The delegates want a rule before the passenger list closes.', [
      order('witnesses', 'Accept paired witness statements', 'Two independent witnesses can vouch for a passenger. Volunteer registrars take on the extra work.', { institutionalTrust: 3, mentalLoad: 2 },
        'The first family without papers boarded on the word of two former neighbours.', 'The missing names ledger', 'Registrars reconciled the handwritten lists and returned copies to both shores.', { publicReality: 2 }),
      order('ombuds', 'Seat a neutral appeals office', 'Pay for an independent hearing so neither side can veto a family alone.', { aseanCohesion: 3, financialContinuity: -2 },
        'An independent clerk heard the disputed cases before the last departure.', 'Passenger appeals recognised', 'Both delegations agreed to honour the same appeals at the next exchange.', { institutionalTrust: 2 }),
    ], undefined, 'pacific-war-front'),
  dispatch(65, 4, 'beds', 'Reception bureau', 'The rooms above the station',
    'A passenger liner becomes a floating hostel. Inland towns have empty rooms, but neither side has agreed who pays for schools and clinics.', [
      order('hosts', 'Pay hosts directly', 'Give households a fixed stipend and let families choose where to stay.', { institutionalTrust: 3, financialContinuity: -2 },
        'Reception desks issued room grants.', 'Children return to class', 'The stipends paid for uniforms as well as rooms.', { publicReality: 2 }),
      order('twins', 'Pair towns across the strait', 'Pool school places and clinic costs under joint councils.', { aseanCohesion: 4, mentalLoad: 2 },
        'Each arrival town found a partner inland.', 'Costs reconciled', 'The paired councils split the first round of bills.', { financialContinuity: 2 }),
    ]),
  dispatch(88, 5, 'archive', 'Records office', 'Who owns the airwaves?',
    'Island presenters kept every public relay bulletin. Families want the recordings; witnesses worry about having their names on air forever.', [
      order('consent', 'Let witnesses release their tapes', 'Keep recordings closed unless the people on them consent.', { institutionalTrust: 3, mentalLoad: 2 },
        'The archive handed the release forms to the witnesses.', 'The first voices return', 'Families began donating recordings in their own words.', { publicReality: 2 }),
      order('redact', 'Publish an anonymised edition', 'Fund an independent editorial team and remove identifying details.', { financialContinuity: -2, publicReality: 3 },
        'The editors published a first volume without names.', 'Island libraries receive copies', 'The verified bulletins became a shared reference across ports.', { aseanCohesion: 2 }),
    ], 'order-relay'),
  dispatch(88, 5, 'armistice', 'Reconstruction table', 'An armistice for the repair yards',
    'Civil shipyards on opposite shores offer to recognise each other\'s repair certificates. The accord can start on Monday. The dispute is over who gets the first dry dock.', [
      order('lifeline', 'Give lifeline ferries priority', 'Restore passenger routes before clearing the commercial backlog.', { institutionalTrust: 3, financialContinuity: -2 },
        'Passenger ferries took the first berths.', 'Commuter crossings reopen', 'Two shore towns recovered a daily passenger service.', { maritimeControl: 2 }),
      order('lottery', 'Run an open berth lottery', 'Offer equal access to large fleets and independents, at the cost of some scheduling certainty.', { publicReality: 3, maritimeControl: -1 },
        'The berth draw took place in public.', 'Independent yards join', 'Smaller repair shops agreed to recognise the cross-strait certificates.', { financialContinuity: 2 }),
    ]),
];

export const DISPATCH_WEEKS = [...new Set(DISPATCHES.map(d => d.week))];

export function dispatchForWeek(state: GameState, week: number) {
  const editions = DISPATCHES.filter(d => d.week === week);
  return editions.find(d => state.firedEvents.includes(d.id))
    ?? editions.find(d => (!d.alternateFor || state.flags.includes(d.alternateFor))
      && (!d.breakingFront || state.warFronts[d.breakingFront].status === 'breaking'));
}
