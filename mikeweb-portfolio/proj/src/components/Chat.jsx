import {useState,useEffect,useRef} from 'react'
import {CONFIG} from '../data'
import {go} from '../utils'
import {reply} from '../reply'

export default function Chat(){
 const [open,setOpen]=useState(false),[v,setV]=useState(""),[busy,setBusy]=useState(false);
 const [msgs,setMsgs]=useState([{f:"b",t:"Hello, I’m the assistant for "+CONFIG.name+". Ask about services, pricing, or how to book a call."}]);
 const end=useRef(null);
 useEffect(()=>{end.current&&end.current.scrollIntoView({block:"end"})},[msgs,open]);
 const send=t=>{t=t.trim();if(!t||busy)return;setV("");setBusy(true);setMsgs(m=>[...m,{f:"u",t}]);setTimeout(()=>{setMsgs(m=>[...m,reply(t)]);setBusy(false)},550)};
 const act=m=>{setOpen(false);go(m.to||"book")};
 if(!open)return (<button className="btn fab" onClick={()=>setOpen(true)} aria-label="Open chat"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>Chat with me</button>);
 return (<div className="chat" role="dialog" aria-label="Chat assistant" onKeyDown={e=>e.key==="Escape"&&setOpen(false)}>
  <div className="ch"><div><strong>{CONFIG.name}</strong><small>Usually replies within a day</small></div><button onClick={()=>setOpen(false)} aria-label="Close chat">Close</button></div>
  <div className="log" role="log" aria-live="polite">
   {msgs.map((m,i)=>(<div key={i} className={"m "+m.f}>{m.t}
     {m.soc&&CONFIG.socials.map(s=>(<a key={s.n} href={s.u} target="_blank" rel="noopener noreferrer">{s.n}</a>))}
     {m.cta&&(<a href="#book" onClick={e=>{e.preventDefault();act(m)}}><strong>{m.cta}</strong></a>)}</div>))}
   {busy&&(<div className="m b muted">Typing…</div>)}<div ref={end}></div></div>
  <div className="chips">{["Who are you?","What do you offer?","How much does it cost?","Book a call","Contact you"].map(c=>(<button key={c} className="chip" onClick={()=>send(c)}>{c}</button>))}</div>
  <form className="cf" style={{display:"flex"}} onSubmit={e=>{e.preventDefault();send(v)}}>
   <input value={v} onChange={e=>setV(e.target.value)} placeholder="Type your question" aria-label="Your message" /><button className="btn" type="submit">Send</button></form></div>);
}
