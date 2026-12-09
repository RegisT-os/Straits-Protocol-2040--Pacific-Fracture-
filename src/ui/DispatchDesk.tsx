import { ArrowUpRight, CalendarDays, Check, Mail } from 'lucide-react';
import type { GameState } from '../game/types/gameTypes';
import { DISPATCH_WEEKS, dispatchForWeek } from '../game/data/dispatches';

export function DispatchDesk({ state }: { state: GameState }) {
  const received = DISPATCH_WEEKS.filter(w => {
    const d = dispatchForWeek(state, w);
    return d && state.firedEvents.includes(d.id);
  }).length;
  return <section className="dispatch-desk feed-scroll" aria-label="Dispatch register">
    <header className="desk-heading">
      <div><p className="desk-code">REGISTRY / CIVIL AFFAIRS</p><h2>Dispatch desk</h2></div>
      <div className="registry-mark"><Mail aria-hidden="true" size={22} />{received} / {DISPATCH_WEEKS.length}</div>
    </header>
    <ol>
      {DISPATCH_WEEKS.map(week => {
        const d = dispatchForWeek(state, week)!;
        const delivered = state.firedEvents.includes(d.id);
        const signed = d.choices.find(c => c.flagsAdded?.every(f => state.flags.includes(f)));
        const missed = !delivered && week < state.week;
        const due = state.scheduledEffects.find(s => s.source === d.title);
        return <li key={week} className={'dispatch-row' + (delivered ? ' delivered' : '')}>
          <div className="register-date"><span>WEEK</span><strong>{week}</strong></div>
          <div className="min-w-0">
            <p className="desk-code">{d.desk} / {signed ? 'Filed' : delivered ? 'Awaiting order' : missed ? 'Not convened' : 'On calendar'}</p>
            <h3>{d.title}</h3>
            <p className="dispatch-body">{signed ? signed.report : delivered ? d.description : missed ? 'No dispatch recorded in this campaign.' : 'Provisional agenda for the close of week ' + week + '.'}</p>
            {signed && <p className="order-line"><Check size={13} />{signed.label}</p>}
            {due && <p className="order-line"><CalendarDays size={13} />W{due.dueWeek} / {due.title}</p>}
            {signed && !due && signed.schedules?.map(s => <p key={s.id} className="order-line"><ArrowUpRight size={13} />{s.title}</p>)}
          </div>
        </li>;
      })}
    </ol>
  </section>;
}
