import {useState} from 'react'
import {CONFIG,SERVICES} from '../data'

export default function Booking(){
 const [done,setDone]=useState(null);
 const submit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
  const body="Name: "+d.name+"\nEmail: "+d.email+"\nService: "+d.service+"\nPreferred date: "+(d.date||"Flexible")+"\n\n"+d.msg;
  setDone(d.name);window.open("https://wa.me/"+CONFIG.wa+"?text="+encodeURIComponent("Booking request\n"+body),"_blank","noopener")};
 return (<form onSubmit={submit}>
  <label>Full name<input name="name" required autoComplete="name" /></label>
  <label>Email<input name="email" type="email" required autoComplete="email" /></label>
  <label>Service<select name="service">{SERVICES.map(s=>(<option key={s[0]}>{s[0]}</option>))}<option>Not sure yet</option></select></label>
  <label>Preferred call date<input name="date" type="date" /></label>
  <label className="full">Tell me about your project<textarea name="msg" required></textarea></label>
  <div className="full"><button className="btn" type="submit">Request a call</button></div>
  {done&&(<p className="ok" role="status">Thank you, {done}. WhatsApp should open with your request ready to send. If it doesn’t, use the Message on WhatsApp button instead.</p>)}</form>);
}
