const initialApps = [
  {name:"SocialChat",category:"Social networking",permissions:["Camera","Microphone","Location"],active:["Camera","Microphone","Location"]},
  {name:"QuickPay",category:"Payments",permissions:["Camera","Location"],active:["Camera"]},
  {name:"MapRoute",category:"Navigation",permissions:["Location"],active:["Location"]},
  {name:"PhotoBox",category:"Photos",permissions:["Camera","Photos"],active:["Camera","Photos"]},
  {name:"StudyDesk",category:"Education",permissions:["Microphone","Files"],active:["Files"]}
];
let apps = JSON.parse(localStorage.getItem("onehubApps") || "null") || structuredClone(initialApps);
let lastResponse = "Your sample permission data is ready. Ask a question using your voice or the command box.";
const $ = id => document.getElementById(id);
function save(){localStorage.setItem("onehubApps",JSON.stringify(apps));renderStats();}
function renderStats(){
  $("appCount").textContent=apps.length;
  $("activeCount").textContent=apps.reduce((n,a)=>n+a.active.length,0);
  $("revokedCount").textContent=apps.reduce((n,a)=>n+a.permissions.length-a.active.length,0);
}
function show(title,message,items=[]){
  $("responseTitle").textContent=title;$("responseText").textContent=message;lastResponse=message;
  $("resultList").innerHTML=items.map(a=>`<div class="result-item"><div><strong>${a.name}</strong><small>${a.detail}</small></div><span class="badge ${a.revoked?'revoked':''}">${a.revoked?'REVOKED':'ACTIVE'}</span></div>`).join("");
  $("status").textContent="Response ready. Tap “Read response aloud” to hear it.";
}
function listAll(){
  const items=[];apps.forEach(a=>a.permissions.forEach(p=>items.push({name:a.name,detail:p,revoked:!a.active.includes(p)})));
  show("All demo permissions",`I found ${apps.length} sample apps and ${items.filter(x=>!x.revoked).length} active permissions. This is fictional demo data.`,items);
}
function processCommand(raw){
  const q = raw.toLowerCase().trim();
  if(!q) return;

  $("commandInput").value = "";

  if(q.includes("reset")){
    apps = structuredClone(initialApps);
    save();
    show("Demo reset","All sample permissions have been restored.");
    return;
  }

  if(q.includes("revoke") || q.includes("remove") || q.includes("बंद") || q.includes("हटा") || q.includes("रद्द")){
    const permission = ["location","camera","microphone","photos","files"]
      .find(p => q.includes(p));

    const app = apps.find(a => q.includes(a.name.toLowerCase()));

    if(!permission || !app){
      show("One detail needed","Say: Revoke location access for SocialChat.");
      return;
    }

    const label = permission.charAt(0).toUpperCase() + permission.slice(1);

    if(!app.permissions.includes(label)){
      show("No matching permission",`${app.name} does not have ${label} in this sample dataset.`);
      return;
    }

    if(!app.active.includes(label)){
      show("Already revoked",`${label} access for ${app.name} is already turned off in this demo.`);
      return;
    }

    app.active = app.active.filter(p => p !== label);
    save();

    show("Demo permission revoked",
      `${label} access for ${app.name} has been turned off in the ONEHUB demo. No real device setting was changed.`,
      [{name:app.name,detail:label,revoked:true}]
    );
    return;
  }

  if(q.includes("all") || (q.includes("show") && q.includes("permission"))){
    listAll();
    return;
  }

  const permission = ["location","camera","microphone","photos","files"]
    .find(p => q.includes(p));

  if(permission){
    const label = permission.charAt(0).toUpperCase() + permission.slice(1);

    const matches = apps
      .filter(a => a.active.includes(label))
      .map(a => ({name:a.name,detail:`${label} permission`,revoked:false}));

    show(`${label} access`,
      matches.length
        ? `${matches.length} sample app(s) currently have ${label.toLowerCase()} access.`
        : `No sample apps currently have ${label.toLowerCase()} access.`,
      matches
    );
    return;
  }

  if(q.includes("explain") || q.includes("what is") || q.includes("meaning")){
    show("Understanding permissions",
      "An app permission is access an app requests to use a feature or data, such as your camera, microphone, photos, files or location. Only grant permissions when they are needed and make sense for the app.");
    return;
  }

  if(q.includes("hello") || q.includes("hi") || q.includes("नमस्ते")){
    show("Hello!","Namaste! I am ONEHUB AI. Ask me which sample apps can access your location, camera, microphone, photos or files.");
    return;
  }

  show("I couldn't match that command",
    "Try: Which apps have location access? Show all app permissions, or Revoke location access for SocialChat.");
}
function speak(text=lastResponse){
  if(!("speechSynthesis" in window)){ $("status").textContent="Speech output is not supported in this browser.";return;}
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=$("language").value;u.rate=.96;speechSynthesis.speak(u);
}
$("commandForm").addEventListener("submit",e=>{e.preventDefault();processCommand($("commandInput").value);});
document.querySelectorAll("[data-command]").forEach(b=>b.addEventListener("click",()=>processCommand(b.dataset.command)));
$("speakAgain").addEventListener("click",()=>speak());
$("resetButton").addEventListener("click",()=>{apps=structuredClone(initialApps);save();show("Demo reset","All sample permissions have been restored.");});
$("micButton").addEventListener("click",()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){$("status").textContent="Voice recognition is unavailable here. Use Chrome on desktop or type a command.";return;}
  const rec=new SR();rec.lang=$("language").value;rec.interimResults=false;rec.maxAlternatives=1;
  rec.onstart=()=>{$("micButton").classList.add("listening");$("micLabel").textContent="Listening…";$("status").textContent="Speak now.";};
  rec.onresult = e => {
  const heard = e.results[0][0].transcript.trim();

  // Display the recognised voice as text
  $("commandInput").value = heard;

  // Show what the AI heard
  $("status").textContent = `Recognised: "${heard}"`;

  // Wait briefly so the user can see the recognised text
  setTimeout(() => {
   function processCommand(raw) {
  const q = raw.toLowerCase().trim();
  const normalized = q.replace(/[^a-z0-9]/g, "");

  if (!q) return;

  $("commandInput").value = "";

  // Reset demo
  if (normalized.includes("reset")) {
    apps = structuredClone(initialApps);
    save();
    show("Demo reset", "All sample permissions have been restored.");
    return;
  }

  // Detect revoke commands
  const revoke =
    /\b(revoke|remove|disable|turn off|switch off|block)\b/i.test(q) ||
    /बंद|हटा|रद्द/.test(q);

  // Identify permission
  const permission = ["location", "camera", "microphone", "photos", "files"]
    .find(p => normalized.includes(p));

  // Identify app, ignoring spaces and punctuation
  const app = apps.find(a => {
    const appName = a.name.toLowerCase().replace(/[^a-z0-9]/g, "");
    return normalized.includes(appName);
  });

  // REVOKE PERMISSION
  if (revoke) {
    if (!permission || !app) {
      show(
        "Command not understood",
        "Please mention both the permission and app name. Example: Revoke location access for SocialChat."
      );
      return;
    }

    const label = permission.charAt(0).toUpperCase() + permission.slice(1);

    if (!app.permissions.includes(label)) {
      show("No matching permission",
        `${app.name} does not have ${label} permission in this demo.`);
      return;
    }

    if (!app.active.includes(label)) {
      show("Already revoked",
        `${label} access for ${app.name} is already turned off.`);
      return;
    }

    app.active = app.active.filter(p => p !== label);

    save();

    show(
      "Permission successfully revoked!",
      `${label} access for ${app.name} has been turned off in the ONEHUB demo. No real device setting was changed.`,
      [{name: app.name, detail: label, revoked: true}]
    );

    return;
  }

  // SHOW ALL PERMISSIONS
  if (normalized.includes("all") ||
      (normalized.includes("show") && normalized.includes("permission"))) {
    listAll();
    return;
  }

  // CHECK PERMISSION ACCESS
  if (permission) {
    const label = permission.charAt(0).toUpperCase() + permission.slice(1);

    const matches = apps
      .filter(a => a.active.includes(label))
      .map(a => ({
        name: a.name,
        detail: `${label} permission`,
        revoked: false
      }));

    show(
      `${label} access`,
      matches.length
        ? `${matches.length} sample app(s) currently have ${label.toLowerCase()} access.`
        : `No sample apps currently have ${label.toLowerCase()} access.`,
      matches
    );

    return;
  }

  // EXPLAIN PERMISSIONS
  if (q.includes("explain") || q.includes("what is") || q.includes("meaning")) {
    show(
      "Understanding permissions",
      "An app permission allows an application to access features or data such as your camera, microphone, photos, files or location."
    );
    return;
  }

  // GREETING
  if (q.includes("hello") || q.includes("hi") || q.includes("नमस्ते")) {
    show("Hello!", "Namaste! I am ONEHUB AI. How can I help you?");
    return;
  }

  show(
    "Command not recognised",
    "Try: Which apps have location access? Or Revoke location access for SocialChat."
  );
                                                            }
    speak();
  }, 1200);
};
  rec.onerror=e=>{$("status").textContent=`Voice input error: ${e.error}. You can type a command instead.`;};
  rec.onend=()=>{$("micButton").classList.remove("listening");$("micLabel").textContent="Tap to speak";};
  rec.start();
});
renderStats();
