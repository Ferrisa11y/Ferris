const $=id=>document.getElementById(id);
const LANG={expectedInputs:[{type:"text",languages:["en"]}],expectedOutputs:[{type:"text",languages:["en"]}]};
chrome.storage.local.get(["ollama","cloud","key"]).then(c=>{$("ollama").value=c.ollama||"";$("cloud").checked=!!c.cloud;$("key").value=c.key||""});
$("save").onclick=()=>chrome.storage.local.set({ollama:$("ollama").value.trim(),cloud:$("cloud").checked,key:$("key").value.trim()}).then(()=>$("ok").textContent="Saved.");
$("get").onclick=async()=>{
  const st=$("st");
  if(!self.LanguageModel||await LanguageModel.availability(LANG)==="unavailable"){st.textContent="This computer or Chrome version cannot run it. Use option 2 or 3.";return}
  try{
    st.textContent="Downloading. This can take a long time. Keep this page open.";
    (await LanguageModel.create({...LANG,monitor:m=>m.addEventListener("downloadprogress",e=>st.textContent="Downloading "+Math.round(e.loaded*100)+"%")})).destroy();
    st.textContent="Chrome AI is ready.";
  }catch(e){st.textContent="Setup failed: "+e.message}
};
