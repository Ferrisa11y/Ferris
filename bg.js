const LANG={expectedInputs:[{type:"text",languages:["en"]}],expectedOutputs:[{type:"text",languages:["en"]}]};
async function chromeAI(system,text){
  if(!self.LanguageModel||await LanguageModel.availability(LANG)!=="available")throw 0;
  const s=await LanguageModel.create({...LANG,initialPrompts:[{role:"system",content:system}]});
  try{return await s.prompt(text)}finally{s.destroy()}
}
async function chat(url,model,system,text,key){
  const r=await fetch(url,{method:"POST",signal:AbortSignal.timeout(90000),
    headers:{"Content-Type":"application/json",...(key&&{Authorization:"Bearer "+key})},
    body:JSON.stringify({model,stream:false,messages:[{role:"system",content:system},{role:"user",content:text}]})});
  if(!r.ok)throw new Error(r.status);
  const d=await r.json();return d.message?.content??d.choices[0].message.content;
}
async function ask({system,text,cloudOK}){
  try{return {text:await chromeAI(system,text),by:"Chrome AI (on this computer)"}}catch{}
  const c=await chrome.storage.local.get(["ollama","cloud","key"]);
  try{return {text:await chat("http://localhost:11434/api/chat",c.ollama||"llama3.2",system,text),by:"Ollama (on this computer)"}}catch{}
  if(!c.cloud||!c.key)return {error:"No AI is ready. Open the Ferris settings to set one up."};
  if(!cloudOK)return {needConsent:true};
  try{return {text:await chat("https://api.groq.com/openai/v1/chat/completions","openai/gpt-oss-20b",system,text,c.key),by:"Groq (cloud)"}}
  catch(e){return {error:"The cloud AI failed ("+e.message+"). You may have hit its free limit."}}
}
chrome.runtime.onMessage.addListener((m,_,send)=>{
  if(m.type==="options"){chrome.runtime.openOptionsPage();return}
  ask(m).then(send);return true;
});
// let only this extension talk to Ollama (Ollama rejects extension origins)
chrome.declarativeNetRequest.updateSessionRules({removeRuleIds:[1],addRules:[{id:1,priority:1,
  action:{type:"modifyHeaders",requestHeaders:[{header:"origin",operation:"remove"}]},
  condition:{urlFilter:"||localhost:11434/",initiatorDomains:[chrome.runtime.id],resourceTypes:["xmlhttprequest"]}}]});
