import { Activity, Archive, BookOpen, CheckCheck, ChevronDown, Cpu, Database, FileText, Flag, GitBranch, Layers, Monitor, PenLine, Search, Server, ShieldCheck, SlidersHorizontal, Timer, UserRound, Wrench, ChartColumn, Network } from 'lucide-react';
import { maps } from './architectureMaps.js';
import './architecture.css';

const icons = { monitor:Monitor, server:Server, clock:Timer, file:FileText, database:Database, activity:Activity, layers:Layers, cpu:Cpu, archive:Archive, shield:ShieldCheck, chart:ChartColumn, split:GitBranch, flag:Flag, sliders:SlidersHorizontal, user:UserRound, search:Search, book:BookOpen, pen:PenLine, tool:Wrench, check:CheckCheck };
const col = slot => 1 + ((slot - 1) % 3) * 2;
const row = slot => 1 + Math.floor((slot - 1) / 3) * 2;
const place = slot => ({gridColumn:col(slot),gridRow:row(slot)});

function Connector({edge:[from,to,label,,kind]}) {
  const vertical = col(from) === col(to);
  const style = {gridColumn:(col(from)+col(to))/2,gridRow:(row(from)+row(to))/2};
  return <div aria-hidden="true" data-from={from} data-to={to} style={style}
    className={['arch-edge',vertical?'vertical':'horizontal',from>to?'reverse':'',kind].join(' ')}>
    <i/><span>{label}</span>
  </div>;
}

function Key({slot,asyncWork}) {
  const samples = asyncWork ? [['','API call'],['both','Read / write'],['async','Queued work'],['trace','Telemetry']] : [['','One way'],['both','Request / result']];
  return <div className="arch-key" style={place(slot)} aria-hidden="true">
    {samples.map(([kind,label])=><div key={label}><i className={kind}/>{label}</div>)}
  </div>;
}

export function Architecture({project,children}) {
  const {nodes,edges,context,note,title,legend,detail} = maps[project];
  const name = slot => nodes.find(([n])=>n===slot)[2];
  return <div className="arch-shell">
    <figure className="arch-panel" aria-label={title+' system architecture'}>
      <figcaption><span><Network size={17} aria-hidden="true"/>System architecture</span><small>{context}</small></figcaption>
      <div className="arch-graph">
        {nodes.map(([slot,icon,title,description,tone])=>{
          const Icon = icons[icon];
          const outbound = edges.filter(([from])=>from===slot);
          return <div key={slot} style={place(slot)} className={'arch-node '+(tone||'')} data-slot={slot}>
            <div className="arch-label"><Icon aria-hidden="true" size={17}/><strong>{title}</strong></div>
            <div className="arch-text">{description}</div>
            {outbound.length>0&&<div className="arch-ports">
              {outbound.map(([,to,,verb,kind])=><div key={to} data-to={to} className={'arch-port '+(kind||'')}>
                <span>{verb} <b>{name(to)}</b></span>
              </div>)}
            </div>}
          </div>;
        })}
        {edges.map(edge=><Connector key={edge[0]+'-'+edge[1]} edge={edge}/>)}
        {legend&&<Key slot={legend} asyncWork={project==='regimpact'}/>}
      </div>
      <div className="arch-note"><ShieldCheck aria-hidden="true" size={18}/><span>{note}</span></div>
    </figure>
    {children&&<details className="arch-original">
      <summary>{detail}<ChevronDown aria-hidden="true" size={17}/></summary>
      {children}
    </details>}
  </div>;
}
