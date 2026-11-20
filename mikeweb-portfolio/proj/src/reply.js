import {CONFIG,SERVICES} from './data'

export function reply(t){
 const s=t.toLowerCase(),has=(...w)=>w.some(x=>s.includes(x));
 if(has("who","about","background","education","university","study"))return{f:"b",t:CONFIG.name+" is a web developer and Business Education graduate of Ekiti State University. He completed an internship with Circo Digital Academy, has trained at NIIT, and works in web development, database management and technical problem-solving. He is also the founder of MicHost, a blood donation platform.",cta:"Read more",to:"about"};
 if(has("book","call","hire","meeting","schedule","available"))return{f:"b",t:"The quickest way is the booking form. Choose a service and a preferred date and I’ll reply on WhatsApp or by email, usually within one working day.",cta:"Open booking form"};
 if(has("contact","talk","reach","email","social","linkedin","instagram","whatsapp"))return{f:"b",t:"You can message "+CONFIG.name+" directly on WhatsApp, or use any of these links:",soc:true,cta:"Open booking form"};
 if(has("price","cost","quote","budget","rate","how much"))return{f:"b",t:"Every project is quoted after a short discovery call, because scope varies a lot. You receive a fixed price in writing before any work begins.",cta:"Request a quote"};
 if(has("ai","bot","automat","assistant"))return{f:"b",t:SERVICES[1][1]+" "+SERVICES[2][1]};
 if(has("web","site","react","app","develop"))return{f:"b",t:SERVICES[0][1]};
 if(has("offer","service","do you do","what"))return{f:"b",t:"Three areas: web development, AI integration, and workflow automation. Tell me what you’re trying to achieve and I’ll point you to the right one.",cta:"See services",to:"services"};
 if(has("time","long","deliver","how soon"))return{f:"b",t:"A typical business website takes 3 to 6 weeks. AI features and larger web apps are scoped individually."};
 return{f:"b",t:"I can answer questions about services, pricing and timelines, or help you get in touch. What would you like to know?"};
}
