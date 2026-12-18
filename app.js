import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const $=s=>document.querySelector(s), app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const savedCfg=JSON.parse(localStorage.getItem('gupshup_cfg')||'{}');
const CFG={...(window.GUPSHUP_CONFIG||{}),...savedCfg};
let sb=null,user=null,me=null,tab='chats',view=null,profiles={},friends=[],requests=[],blocks=[],convs={},groups=[],myGroups=[],statuses=[],channel=null,presence={},typeCh=null;
const CITIES=['Peshawar','Karachi','Lahore','Islamabad','Rawalpindi','Faisalabad','Multan','Quetta','Hyderabad','Gujranwala','Sialkot','Bahawalpur','Sargodha','Abbottabad','Mardan','Swat','Other'];
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2800)}
function av(p,cls=''){if(!p)return `<div class="av ${cls}">?</div>`;return p.photo_url?`<div class="av ${cls}"><img src="${esc(p.photo_url)}" alt=""></div>`:`<div class="av ${cls}">${esc((p.name||'?')[0].toUpperCase())}</div>`}
function time(ts){const d=new Date(ts);return d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}
function usernameError(u){u=(u||'').trim().toLowerCase();if(u.length<8)return 'Username kam se kam 8 harf ka ho';if(!/^[a-z0-9_]+$/.test(u))return 'Sirf choti abc, 123 aur _ chalega';if(!/[a-z]/.test(u))return 'Username mein abc (harf) lazmi hai';if(!/[0-9]/.test(u))return 'Username mein 123 (number) lazmi hai';return ''}
function suggestions(name,base){const b=(base||name||'user').toLowerCase().replace(/[^a-z]/g,'').slice(0,10)||'user';const out=[];for(const s of ['786pk','123pk','786khan','123','007pk','786','1234','pk786']){const u=(b+s).slice(0,30);if(!usernameError(u)&&!out.includes(u))out.push(u)}return out.slice(0,5)}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

function setupScreen(){
 app.innerHTML=`<div class="welcome"><img src="icons/icon-512.png"><h1>Gup<span>Shup</span></h1>
 <p class="muted">App tayyar hai. Asal chat ke liye Supabase ki free keys lagani hain.<br>Password ya service-role key kabhi yahan mat dalna — sirf Project URL aur anon/publishable key.</p>
 <div class="card" style="text-align:left"><div class="field"><label>Supabase Project URL</label><input id="cfgUrl" placeholder="https://xxxx.supabase.co" value="${esc(CFG.SUPABASE_URL||'')}"></div>
 <div class="field"><label>Anon / Publishable Key</label><input id="cfgKey" placeholder="eyJ... ya sb_publishable_..." value="${esc(CFG.SUPABASE_ANON_KEY||'')}"></div>
 <button class="btn" id="cfgSave">Keys Lagao Aur App Chalao</button>
 <p class="small muted">Steps README-SETUP-Roman-Urdu.md mein hain. Keys is phone par save hongi; asal launch par server ke env vars mein lagengi.</p></div></div>`;
 $('#cfgSave').onclick=()=>{const u=$('#cfgUrl').value.trim(),k=$('#cfgKey').value.trim();if(!u||!k)return toast('URL aur key dono dalo');
  localStorage.setItem('gupshup_cfg',JSON.stringify({SUPABASE_URL:u,SUPABASE_ANON_KEY:k}));location.reload()};
}

async function boot(){
 if(!CFG.SUPABASE_URL||!CFG.SUPABASE_ANON_KEY)return setupScreen();
 sb=createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY);
 const {data}=await sb.auth.getSession();user=data.session?.user||null;
 sb.auth.onAuthStateChange(async(_e,s)=>{user=s?.user||null;await route()});
 await route();
}
async function route(){
 if(!user)return welcome();
 const {data}=await sb.from('profiles').select('*').eq('id',user.id).maybeSingle();me=data;
 if(!me)return profileSetup();
 await loadAll();subscribe();render();
}
function welcome(){
 const invite=new URLSearchParams(location.search).get('u');
 app.innerHTML=`<div class="welcome"><img src="icons/icon-512.png"><h1>Gup<span>Shup</span></h1>
 <p style="font-size:19px;font-weight:700">GupShup mein khush amdeed</p><p class="muted">Doston se chat karo, apne sheher se juro</p>
 ${invite?`<div class="card">Tumhein <b>@${esc(invite)}</b> ne bulaya hai. Account banao, phir request bhejo.</div>`:''}
 <button class="btn" id="google" style="margin:18px 0 10px">Google Se Account Banao / Login</button>
 <button class="btn ghost" id="emailBtn">Email Se Login</button>
 <div id="emailBox"></div>
 <p class="small muted" style="margin-top:18px">🔒 Sirf naam aur username dikhega, number nahi</p></div>`;
 $('#google').onclick=async()=>{const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(error)toast(error.message)};
 $('#emailBtn').onclick=()=>{$('#emailBox').innerHTML=`<div class="card" style="text-align:left"><div class="field"><label>Email</label><input id="em" type="email"></div><div class="field"><label>Password</label><input id="pw" type="password"></div><button class="btn" id="emGo">Login / Account Banao</button></div>`;
  $('#emGo').onclick=async()=>{const email=$('#em').value.trim(),password=$('#pw').value;let r=await sb.auth.signInWithPassword({email,password});
   if(r.error){r=await sb.auth.signUp({email,password});if(r.error)return toast(r.error.message);toast('Account ban gaya. Email confirm karna pare to inbox dekho, phir login karo.')}}};
}
function profileSetup(){
 const gname=user.user_metadata?.full_name||user.user_metadata?.name||'';
 app.innerHTML=`<div class="welcome" style="text-align:left"><div style="text-align:center"><img src="icons/icon-512.png" style="width:84px;height:84px"><h1 style="font-size:30px">Gup<span>Shup</span></h1><p class="muted">Apni profile banao</p></div>
 <div class="field"><label>Tumhara naam</label><input id="pName" value="${esc(gname)}" placeholder="Ali"></div>
 <div class="field"><label>Username (8+ harf, abc + 123 lazmi)</label><input id="pUser" placeholder="ali786pk" autocapitalize="none"><div class="err" id="uErr"></div><div class="chips" id="uSug"></div></div>
 <div class="field"><label>Sheher</label><select id="pCity">${CITIES.map(c=>`<option>${c}</option>`).join('')}</select></div>
 <div class="field"><label>Photo (chaaho to)</label><input id="pPhoto" type="file" accept="image/*"></div>
 <button class="btn" id="pSave">Account Tayyar Karo</button></div>`;
 const check=async()=>{const u=$('#pUser').value.trim().toLowerCase();let e=usernameError(u);$('#uSug').innerHTML='';
  if(!e){const{data}=await sb.from('profiles').select('id').eq('username',u).maybeSingle();if(data)e='Ye username pehle se liya hua hai'}
  $('#uErr').textContent=e;$('#uErr').className=e?'err':'ok';if(!e)$('#uErr').textContent='✓ Ye username khaali hai';
  if(e)$('#uSug').innerHTML=suggestions($('#pName').value,u).map(s=>`<button class="chip" data-u="${s}">@${s}</button>`).join(''),
   document.querySelectorAll('#uSug .chip').forEach(b=>b.onclick=()=>{$('#pUser').value=b.dataset.u;check()});return !e};
 $('#pUser').oninput=()=>check();
 $('#pSave').onclick=async()=>{if(!$('#pName').value.trim())return toast('Naam likho');if(!await check())return toast('Username theek karo');
  let photo_url=user.user_metadata?.avatar_url||null;const f=$('#pPhoto').files[0];
  if(f){const path=`${user.id}/${Date.now()}-${f.name}`;const up=await sb.storage.from('gupshup').upload(path,f);if(up.error)return toast(up.error.message);
   photo_url=sb.storage.from('gupshup').getPublicUrl(path).data.publicUrl}
  const city=$('#pCity').value;
  const{error}=await sb.from('profiles').insert({id:user.id,name:$('#pName').value.trim(),username:$('#pUser').value.trim().toLowerCase(),city,photo_url});
  if(error)return toast(error.message);
  await sb.from('rooms').upsert({id:'city:'+city.toLowerCase(),title:city+' Room',kind:'city'});
  toast('Khush amdeed GupShup mein!');await route()};
}
async function loadAll(){
 const [pr,fr,bl,cm,gr,gm,st]=await Promise.all([
  sb.from('profiles').select('*'),sb.from('friendships').select('*').or(`requester.eq.${me.id},addressee.eq.${me.id}`),
  sb.from('blocks').select('*').eq('blocker',me.id),sb.from('conversation_members').select('*'),
  sb.from('groups').select('*').order('created_at',{ascending:false}),sb.from('group_members').select('*').eq('user_id',me.id),
  sb.from('statuses').select('*').gte('created_at',new Date(Date.now()-864e5).toISOString()).order('created_at',{ascending:false})]);
 profiles=Object.fromEntries((pr.data||[]).map(p=>[p.id,p]));me=profiles[me.id]||me;
 const all=fr.data||[];friends=all.filter(f=>f.status==='accepted');requests=all.filter(f=>f.status==='pending'&&f.addressee===me.id);
 blocks=(bl.data||[]).map(b=>b.blocked);groups=gr.data||[];myGroups=(gm.data||[]).map(g=>g.group_id);statuses=st.data||[];
 convs={};(cm.data||[]).forEach(m=>{(convs[m.conversation_id]??=[]).push(m.user_id)});
 await sb.from('profiles').update({last_seen:new Date().toISOString()}).eq('id',me.id);
}
function friendIds(){return friends.map(f=>f.requester===me.id?f.addressee:f.requester)}
function subscribe(){if(channel)sb.removeChannel(channel);
 channel=sb.channel('gupshup-live').on('postgres_changes',{event:'*',schema:'public'},async()=>{await loadAll();if(view?.kind==='chat'||view?.kind==='room'||view?.kind==='group')loadMessages();else render()}).subscribe();
 const pres=sb.channel('presence',{config:{presence:{key:me.id}}});
 pres.on('presence',{event:'sync'},()=>{presence=pres.presenceState();if(!view)render()}).subscribe(async s=>{if(s==='SUBSCRIBED')await pres.track({at:Date.now()})});
}
function online(id){return !!presence[id]}
function shell(inner,fab=''){
 const tabs=[['chats','💬','Chats'],['rooms','🏠','Rooms'],['status','➕','Status'],['groups','👥','Groups'],['profile','👤','Profile']];
 app.innerHTML=`<div class="top"><img class="logo" src="icons/icon-192.png"><div class="brand">Gup<span>Shup</span></div><div class="sp"></div>
 <button class="iconbtn" id="aiBtn">🤖</button><button class="iconbtn" id="searchBtn">🔍</button><button class="iconbtn" id="reqBtn">🔔${requests.length?`<span class="badge">${requests.length}</span>`:''}</button></div>
 <div class="main">${inner}</div>${fab}<nav class="nav">${tabs.map(([k,i,l])=>`<button data-tab="${k}" class="${tab===k?'on':''}"><b>${i}</b>${l}</button>`).join('')}</nav>`;
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;view=null;render()});
 $('#searchBtn').onclick=searchSheet;$('#aiBtn').onclick=aiSheet;$('#reqBtn').onclick=requestsSheet;
}
function render(){if(view)return renderView();
 if(tab==='chats')return renderChats();if(tab==='rooms')return renderRooms();if(tab==='status')return renderStatus();
 if(tab==='groups')return renderGroups();return renderProfile()}
async function renderChats(){
 const ids=friendIds().filter(id=>!blocks.includes(id));
 const st=[me,...ids.map(id=>profiles[id]).filter(Boolean)];
 let rows='';
 for(const id of ids){const p=profiles[id];if(!p)continue;
  const cid=Object.keys(convs).find(c=>convs[c].includes(me.id)&&convs[c].includes(id));
  let last='',unread=0;
  if(cid){const{data}=await sb.from('messages').select('*').eq('conversation_id',cid).order('created_at',{ascending:false}).limit(20);
   last=data?.[0]?((data[0].sender===me.id?'Tum: ':'')+data[0].body):'';unread=(data||[]).filter(m=>m.sender!==me.id&&!m.read_at).length}
  rows+=`<button class="row" data-chat="${id}">${av(p)}<div class="grow"><div class="name">${esc(p.name)} ${online(id)?'<span class="green">●</span>':''}</div><div class="preview">${esc(last||'@'+p.username)}</div></div><div>${unread?`<span class="badge">${unread}</span>`:''}</div></button>`}
 shell(`<div class="statusrow">${st.map(p=>`<button class="st" data-status="${p.id}">${av(p)}<div>${p.id===me.id?'Mera Status':esc(p.name.split(' ')[0])}</div></button>`).join('')}</div>
 ${requests.length?`<div class="card">🔔 <b>${requests.length} friend request</b> aayi hai <button class="btn sm" id="seeReq">Dekho</button></div>`:''}
 ${rows||`<div class="empty"><div class="big">💬</div>Abhi koi dost nahi hai.<br>Upar 🔍 se dost ka username dhoondh kar request bhejo,<br>ya apna invite link bhejo:<br><b>@${esc(me.username)}</b><br><br><button class="btn sm" id="invite">Invite Link Copy Karo</button></div>`}`,
 `<button class="fab" id="fabSearch">＋</button>`);
 document.querySelectorAll('[data-chat]').forEach(b=>b.onclick=()=>openChat(b.dataset.chat));
 document.querySelectorAll('[data-status]').forEach(b=>b.onclick=()=>{tab='status';render()});
 const inv=$('#invite');if(inv)inv.onclick=copyInvite;const sr=$('#seeReq');if(sr)sr.onclick=requestsSheet;
 $('#fabSearch').onclick=searchSheet;
}
function copyInvite(){navigator.clipboard?.writeText(location.origin+location.pathname+'?u='+me.username);toast('Invite link copy ho gaya')}
function renderRooms(){
 const city=me.city;
 shell(`<div class="seg" style="margin-bottom:6px"><button class="on">Rooms</button><button id="segGroups">Groups</button></div>
 <div class="roomcard citybg"><h3>📍 Mera Sheher</h3><p>${esc(city)} ke logon se baat karo</p><div><button class="btn sm" data-room="city:${esc(city.toLowerCase())}" data-title="${esc(city)} Room">Join Karo ›</button></div></div>
 <div class="roomcard pakbg"><h3>🇵🇰 Pakistan</h3><p>Pakistan ki baat, Pakistan ke logon ke saath 💚</p><div><button class="btn sm" data-room="pakistan" data-title="Pakistan Room">Join Karo ›</button></div></div>
 <div class="roomcard worldbg"><h3>🌍 World</h3><p>Duniya bhar ke doston se baat karo 🤝</p><div><button class="btn sm" data-room="world" data-title="World Room">Join Karo ›</button></div></div>
 <p class="small muted">Rooms sab ke liye khule hain. Private chat sirf friend request accept hone par hogi.</p>`);
 document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{view={kind:'room',id:b.dataset.room,title:b.dataset.title};renderView()});
 $('#segGroups').onclick=()=>{tab='groups';render()};
}
function renderStatus(){
 shell(`<button class="row" id="addStatus">${av(me)}<div class="grow"><div class="name">Mera Status</div><div class="preview">Apni zindagi ke lamhe share karo</div></div><span class="badge" style="width:34px;height:34px;font-size:20px">＋</span></button>
 <div class="grid">${statuses.map(s=>{const p=profiles[s.user_id];return `<div class="statuscard">${s.image_url?`<img src="${esc(s.image_url)}">`:''}<div class="pad"><b>${esc(p?.name||'')}</b><div class="small muted">${time(s.created_at)}</div><div>${esc(s.text||'')}</div></div></div>`}).join('')}</div>
 ${statuses.length?'':'<div class="empty"><div class="big">📸</div>Abhi koi status nahi. Pehla status tum lagao!</div>'}`);
 $('#addStatus').onclick=()=>sheet(`<h3>Status Lagao</h3><div class="field"><label>Photo</label><input id="stFile" type="file" accept="image/*"></div>
 <div class="field"><label>Text</label><input id="stText" placeholder="Aaj ka din kaisa hai?"></div><button class="btn" id="stGo">Status Lagao</button>`,async()=>{
  let image_url=null;const f=$('#stFile').files[0];
  if(f){const path=`${me.id}/status-${Date.now()}-${f.name}`;const up=await sb.storage.from('gupshup').upload(path,f);if(up.error)return toast(up.error.message);
   image_url=sb.storage.from('gupshup').getPublicUrl(path).data.publicUrl}
  const{error}=await sb.from('statuses').insert({user_id:me.id,image_url,text:$('#stText').value.trim()});
  if(error)return toast(error.message);closeSheet();await loadAll();render();toast('Status lag gaya')});
}
function renderGroups(){
 const mine=groups.filter(g=>myGroups.includes(g.id)),other=groups.filter(g=>!myGroups.includes(g.id));
 const row=g=>`<button class="row" data-group="${g.id}"><div class="av" style="background:${esc(g.color)}">${esc(g.icon||'👥')}</div>
  <div class="grow"><div class="name">${esc(g.name)}</div><div class="preview">${esc(g.description||'')}</div></div>
  ${myGroups.includes(g.id)?'':'<span class="badge">Join</span>'}</button>`;
 shell(`${mine.length?'<h4>Mere Groups</h4>'+mine.map(row).join(''):''}${other.length?'<h4>Sab Groups</h4>'+other.map(row).join(''):''}
 ${groups.length?'':'<div class="empty"><div class="big">👥</div>Abhi koi group nahi.<br>Neeche ＋ se pehla group banao.</div>'}`,
 `<button class="fab" id="fabGroup">＋</button>`);
 document.querySelectorAll('[data-group]').forEach(b=>b.onclick=async()=>{const g=groups.find(x=>x.id===b.dataset.group);
  if(!myGroups.includes(g.id)){const{error}=await sb.from('group_members').insert({group_id:g.id,user_id:me.id});if(error)return toast(error.message);await loadAll()}
  view={kind:'group',id:g.id,title:g.name};renderView()});
 $('#fabGroup').onclick=createGroupSheet;
}
function createGroupSheet(){
 const ids=friendIds();
 sheet(`<h3>Naya Group Banao</h3><div class="field"><label>Group ka naam</label><input id="gName" placeholder="Cricket Dost"></div>
 <div class="field"><label>Description</label><input id="gDesc" placeholder="Kal match hai kya?"></div>
 <div class="field"><label>Icon (emoji)</label><input id="gIcon" value="👥" maxlength="4"></div>
 <div class="field"><label>Rang</label><input id="gColor" type="color" value="#00a844"></div>
 <label class="small muted">Dost add karo</label>${ids.map(id=>`<label class="row"><input type="checkbox" class="gMem" value="${id}">${av(profiles[id],'sm')}<span>${esc(profiles[id]?.name||'')}</span></label>`).join('')||'<p class="muted small">Abhi dost nahi hain, group baad mein bhi dost add ho sakte hain.</p>'}
 <button class="btn" id="gGo">Group Banao</button>`,async()=>{
  const name=$('#gName').value.trim();if(!name)return toast('Group ka naam likho');
  const{data,error}=await sb.from('groups').insert({name,description:$('#gDesc').value.trim(),icon:$('#gIcon').value||'👥',color:$('#gColor').value,owner:me.id}).select().single();
  if(error)return toast(error.message);
  const mem=[me.id,...[...document.querySelectorAll('.gMem:checked')].map(c=>c.value)];
  await sb.from('group_members').insert(mem.map(user_id=>({group_id:data.id,user_id})));
  closeSheet();await loadAll();view={kind:'group',id:data.id,title:name};renderView();toast('Group ban gaya')});
}

function settings(){return me.settings||{}}
async function saveSettings(s){me.settings=s;const{error}=await sb.from('profiles').update({settings:s}).eq('id',me.id);if(error)toast(error.message);else toast('Setting save ho gayi')}
function renderProfile(){
 const items=[['profile','👤','Profile','Naam, username, photo, sheher'],['privacy','🔒','Privacy','Photo, online, status kaun dekhe'],['notif','🔔','Notifications','Message aur group alerts'],['chats','💬','Chats','Theme, wallpaper, font size'],['rooms','🏠','Rooms','City/Pakistan/World mute'],['groups','👥','Groups','Mere groups'],['storage','💾','Storage','Data aur cache'],['block','🚫','Block List','Block kiye hue log'],['help','❓','Help','Madad aur rules']];
 shell(`<div style="text-align:center;padding:10px">${av(me,'lg')}<div style="font-size:21px;font-weight:800;margin-top:6px">${esc(me.name)}</div>
 <div class="muted">@${esc(me.username)} · 📍 ${esc(me.city)}</div><div class="small">${esc(me.about||'')}</div>
 <button class="btn sm" id="invite2" style="margin-top:8px">Invite Link Copy Karo</button></div>
 ${items.map(([k,i,t,d])=>`<button class="setrow" data-set="${k}"><span class="ic">${i}</span><span class="grow"><b>${t}</b><div class="small muted">${d}</div></span>›</button>`).join('')}
 <button class="btn danger" id="logout" style="margin-top:14px">Logout</button>`);
 $('#invite2').onclick=copyInvite;
 document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>settingsPage(b.dataset.set));
 $('#logout').onclick=async()=>{await sb.auth.signOut();me=null;user=null;welcome()};
}
function backBar(title){return `<div class="chathead"><button class="iconbtn" id="backBtn">←</button><b style="font-size:17px">${title}</b></div>`}
function settingsPage(k){
 const s=JSON.parse(JSON.stringify(settings()));s.privacy??={};s.notifications??={};s.chats??={};s.roomsMuted??={};
 let body='';
 const seg=(path,val)=>`<div class="seg" data-path="${path}">${[['sab','Sab'],['dost','Sirf Dost'],['koi','Koi Nahi']].map(([v,l])=>`<button data-v="${v}" class="${val===v?'on':''}">${l}</button>`).join('')}</div>`;
 const sw=(path,val)=>`<button class="switch ${val?'on':''}" data-sw="${path}"></button>`;
 const line=(t,d,ctl)=>`<div class="setrow"><span class="grow"><b>${t}</b><div class="small muted">${d}</div></span>${ctl}</div>`;
 if(k==='profile')body=`<div class="field"><label>Naam</label><input id="sName" value="${esc(me.name)}"></div>
  <div class="field"><label>Username (8+ harf, abc + 123)</label><input id="sUser" value="${esc(me.username)}" autocapitalize="none"><div class="err" id="sUErr"></div><div class="chips" id="sUSug"></div></div>
  <div class="field"><label>About</label><input id="sAbout" value="${esc(me.about||'')}" placeholder="Assalamualaikum!"></div>
  <div class="field"><label>Sheher</label><select id="sCity">${CITIES.map(c=>`<option ${c===me.city?'selected':''}>${c}</option>`).join('')}</select></div>
  <div class="field"><label>Photo badlo</label><input id="sPhoto" type="file" accept="image/*"></div><button class="btn" id="sSave">Save Karo</button>`;
 else if(k==='privacy')body=[['photo','Profile Photo','Photo kaun dekh sakta hai'],['about','About','About kaun dekh sakta hai'],['online','Online / Last Seen','Online hona kaun dekhe'],['status','Status','Status kaun dekh sakta hai'],['requests','Friend Requests','Request kaun bhej sakta hai']]
  .map(([p,t,d])=>`<div style="padding:9px 4px"><b>${t}</b><div class="small muted" style="margin-bottom:6px">${d}</div>${seg('privacy.'+p,s.privacy[p]||'sab')}</div>`).join('')
  +line('Read Receipts (neelay tick)','Band karo to dusre ko neelay tick nahi dikhenge',sw('privacy.readReceipts',s.privacy.readReceipts!==false));
 else if(k==='notif')body=[['messages','Messages','Private chat ki notification'],['groups','Groups','Group messages'],['rooms','Rooms','City/Pakistan/World rooms'],['sound','Sound','Notification ki awaaz'],['vibration','Vibration','Phone vibrate kare']]
  .map(([p,t,d])=>line(t,d,sw('notifications.'+p,!!s.notifications[p]))).join('');
 else if(k==='chats')body=`<div style="padding:9px 4px"><b>Theme</b><div class="seg" data-path="chats.theme">${[['dark','Dark'],['green','Green'],['blue','Blue']].map(([v,l])=>`<button data-v="${v}" class="${(s.chats.theme||'dark')===v?'on':''}">${l}</button>`).join('')}</div></div>
  <div style="padding:9px 4px"><b>Wallpaper</b><div class="seg" data-path="chats.wallpaper">${[['default','Default'],['plain','Saada'],['dots','Dots']].map(([v,l])=>`<button data-v="${v}" class="${(s.chats.wallpaper||'default')===v?'on':''}">${l}</button>`).join('')}</div></div>
  <div style="padding:9px 4px"><b>Font Size</b><div class="seg" data-path="chats.fontSize">${[['small','Chota'],['normal','Normal'],['large','Bada']].map(([v,l])=>`<button data-v="${v}" class="${(s.chats.fontSize||'normal')===v?'on':''}">${l}</button>`).join('')}</div></div>`
  +line('Enter se message bhejo','Keyboard ka enter dabane par send',sw('chats.enterToSend',!!s.chats.enterToSend));
 else if(k==='rooms')body=[['city','Mera Sheher Room'],['pakistan','Pakistan Room'],['world','World Room']].map(([p,t])=>line(t,'Mute karo to is room ki notification nahi aayegi',sw('roomsMuted.'+p,!!s.roomsMuted[p]))).join('');
 else if(k==='groups')body=groups.filter(g=>myGroups.includes(g.id)).map(g=>`<div class="row"><div class="av" style="background:${esc(g.color)}">${esc(g.icon)}</div><div class="grow"><b>${esc(g.name)}</b></div></div>`).join('')||'<div class="empty">Koi group nahi hai</div>';
 else if(k==='storage')body=`<div class="card">Chats aur photos Supabase free plan mein save hote hain (500 MB database, 1 GB files).<br><br><button class="btn ghost" id="clearCache">Is Phone Ka Cache Saaf Karo</button></div>`;
 else if(k==='block')body=blocks.length?blocks.map(id=>`<div class="row">${av(profiles[id])}<div class="grow"><b>${esc(profiles[id]?.name||'User')}</b><div class="small muted">@${esc(profiles[id]?.username||'')}</div></div><button class="btn sm" data-unblock="${id}">Unblock</button></div>`).join(''):'<div class="empty"><div class="big">🚫</div>Koi block nahi hai</div>';
 else body=`<div class="card"><b>GupShup kaise kaam karta hai?</b><br><br>• Username se dost dhoondho, request bhejo. Accept ho to hi private chat khulegi.<br>• City, Pakistan aur World rooms sab ke liye khule hain.<br>• Tang karne wale ko Block aur Report karo.<br>• Kisi ka number ya email nahi dikhta.<br><br><b>Rules:</b> Gaali, spam aur kisi ko tang karna mana hai. Report hone par account band ho sakta hai.</div>`;
 app.innerHTML=backBar({profile:'Profile',privacy:'Privacy',notif:'Notifications',chats:'Chats',rooms:'Rooms',groups:'Groups',storage:'Storage',block:'Block List',help:'Help'}[k])+`<div class="main">${body}</div>`;
 $('#backBtn').onclick=()=>{tab='profile';render()};
 const setPath=(path,val)=>{const[a,b]=path.split('.');s[a][b]=val;saveSettings(s)};
 document.querySelectorAll('.seg').forEach(g=>g.querySelectorAll('button').forEach(b=>b.onclick=()=>{g.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');setPath(g.dataset.path,b.dataset.v);applyLook()}));
 document.querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{b.classList.toggle('on');setPath(b.dataset.sw,b.classList.contains('on'))});
 document.querySelectorAll('[data-unblock]').forEach(b=>b.onclick=async()=>{await sb.from('blocks').delete().eq('blocker',me.id).eq('blocked',b.dataset.unblock);await loadAll();settingsPage('block');toast('Unblock ho gaya')});
 const cc=$('#clearCache');if(cc)cc.onclick=async()=>{const ks=await caches.keys();await Promise.all(ks.map(x=>caches.delete(x)));toast('Cache saaf ho gaya')};
 const ss=$('#sSave');if(ss){const check=async()=>{const u=$('#sUser').value.trim().toLowerCase();let e=usernameError(u);$('#sUSug').innerHTML='';
   if(!e&&u!==me.username){const{data}=await sb.from('profiles').select('id').eq('username',u).maybeSingle();if(data)e='Ye username pehle se liya hua hai'}
   $('#sUErr').textContent=e||'✓ Theek hai';$('#sUErr').className=e?'err':'ok';
   if(e){$('#sUSug').innerHTML=suggestions($('#sName').value,u).map(x=>`<button class="chip" data-u="${x}">@${x}</button>`).join('');
    document.querySelectorAll('#sUSug .chip').forEach(b=>b.onclick=()=>{$('#sUser').value=b.dataset.u;check()})}return !e};
  $('#sUser').oninput=check;
  ss.onclick=async()=>{if(!await check())return toast('Username theek karo');let photo_url=me.photo_url;const f=$('#sPhoto').files[0];
   if(f){const path=`${me.id}/${Date.now()}-${f.name}`;const up=await sb.storage.from('gupshup').upload(path,f);if(up.error)return toast(up.error.message);
    photo_url=sb.storage.from('gupshup').getPublicUrl(path).data.publicUrl}
   const{error}=await sb.from('profiles').update({name:$('#sName').value.trim(),username:$('#sUser').value.trim().toLowerCase(),about:$('#sAbout').value.trim(),city:$('#sCity').value,photo_url}).eq('id',me.id);
   if(error)return toast(error.message);await loadAll();toast('Profile save ho gayi');tab='profile';render()}}
}
function applyLook(){const c=settings().chats||{};document.body.style.fontSize=c.fontSize==='small'?'14px':c.fontSize==='large'?'17px':'15px'}
function sheet(html,onReady){closeSheet();const m=document.createElement('div');m.className='modal';m.id='modal';
 m.innerHTML=`<div class="sheet">${html}</div>`;document.body.append(m);m.onclick=e=>{if(e.target===m)closeSheet()};if(onReady)onReady()}
function closeSheet(){$('#modal')?.remove()}
function searchSheet(){
 sheet(`<h3>Dost Dhoondho</h3><div class="searchbar"><input id="q" placeholder="Username likho, maslan ali786pk" autocapitalize="none"><button class="btn sm" id="qGo">Dhoondho</button></div><div id="qRes"></div>`,()=>{
  const go=async()=>{const q=$('#q').value.trim().toLowerCase().replace(/^@/,'');if(!q)return;
   const{data}=await sb.from('profiles').select('*').ilike('username',`%${q}%`).limit(10);
   $('#qRes').innerHTML=(data||[]).filter(p=>p.id!==me.id).map(p=>{const isF=friendIds().includes(p.id);
    return `<div class="row">${av(p)}<div class="grow"><b>${esc(p.name)}</b><div class="small muted">@${esc(p.username)} · ${esc(p.city)}</div></div>
    ${isF?'<span class="green small">Dost hai ✓</span>':blocks.includes(p.id)?'<span class="small muted">Block hai</span>':`<button class="btn sm" data-req="${p.id}">Request Bhejo</button>`}</div>`}).join('')||'<div class="empty">Is username ka koi banda nahi mila</div>';
   document.querySelectorAll('[data-req]').forEach(b=>b.onclick=async()=>{
    const{error}=await sb.from('friendships').insert({requester:me.id,addressee:b.dataset.req});
    if(error)return toast(error.message.includes('duplicate')?'Request pehle se bheji hui hai':error.message);
    toast('Friend request bhej di');closeSheet()})};
  $('#qGo').onclick=go;$('#q').onkeydown=e=>{if(e.key==='Enter')go()}});
}
function requestsSheet(){
 sheet(`<h3>Friend Requests</h3>${requests.length?requests.map(r=>{const p=profiles[r.requester];return `<div class="row">${av(p)}<div class="grow"><b>${esc(p?.name||'')}</b><div class="small muted">@${esc(p?.username||'')} · ${esc(p?.city||'')}</div></div>
 <button class="btn sm" data-acc="${r.id}">Accept</button><button class="btn sm danger" data-rej="${r.id}">Reject</button></div>`}).join(''):'<div class="empty">Koi nayi request nahi hai</div>'}`,()=>{
  document.querySelectorAll('[data-acc]').forEach(b=>b.onclick=async()=>{await sb.from('friendships').update({status:'accepted'}).eq('id',b.dataset.acc);closeSheet();await loadAll();tab='chats';render();toast('Dost ban gaya, ab chat kar sakte ho')});
  document.querySelectorAll('[data-rej]').forEach(b=>b.onclick=async()=>{await sb.from('friendships').update({status:'rejected'}).eq('id',b.dataset.rej);closeSheet();await loadAll();render();toast('Request reject kar di')})});
}
async function openChat(otherId){
 let cid=Object.keys(convs).find(c=>convs[c].includes(me.id)&&convs[c].includes(otherId));
 if(!cid){const{data,error}=await sb.from('conversations').insert({}).select().single();if(error)return toast(error.message);cid=data.id;
  await sb.from('conversation_members').insert([{conversation_id:cid,user_id:me.id},{conversation_id:cid,user_id:otherId}]);await loadAll()}
 view={kind:'chat',id:cid,other:otherId,title:profiles[otherId]?.name||'Chat'};renderView();
}
function renderView(){
 const v=view;let head='';
 if(v.kind==='chat'){const p=profiles[v.other];head=`${av(p,'sm')}<div class="grow"><b>${esc(p?.name||'')}</b><div class="small ${online(v.other)?'green':'muted'}">${online(v.other)?'Online':'@'+esc(p?.username||'')}</div></div>`}
 else if(v.kind==='group'){const g=groups.find(x=>x.id===v.id);head=`<div class="av sm" style="background:${esc(g?.color||'#00a844')}">${esc(g?.icon||'👥')}</div><div class="grow"><b>${esc(v.title)}</b><div class="small muted">Group</div></div>`}
 else head=`<div class="av sm">🏠</div><div class="grow"><b>${esc(v.title)}</b><div class="small muted">Sab log baat kar sakte hain</div></div>`;
 app.innerHTML=`<div class="chathead"><button class="iconbtn" id="backBtn">←</button>${head}<button class="iconbtn" id="menuBtn">⋮</button></div>
 <div class="msgs" id="msgs"></div><div class="typing" id="typing" style="padding:0 14px;min-height:16px"></div><div class="composer"><button class="iconbtn" id="emojiBtn">😊</button>
 <input id="msgIn" placeholder="Message likho…"><button class="send" id="sendBtn">➤</button></div>`;
 $('#backBtn').onclick=()=>{view=null;render()};
 $('#menuBtn').onclick=chatMenu;
 $('#emojiBtn').onclick=()=>{$('#msgIn').value+='😊';$('#msgIn').focus()};
 const send=async()=>{const body=$('#msgIn').value.trim();if(!body)return;$('#msgIn').value='';
  const table=v.kind==='chat'?'messages':v.kind==='room'?'room_messages':'group_messages';
  const row=v.kind==='chat'?{conversation_id:v.id,sender:me.id,body}:v.kind==='room'?{room_id:v.id,sender:me.id,body}:{group_id:v.id,sender:me.id,body};
  const{error}=await sb.from(table).insert(row);if(error)toast(error.message);loadMessages()};
 $('#sendBtn').onclick=send;
 $('#msgIn').onkeydown=e=>{if(e.key==='Enter'&&(settings().chats?.enterToSend||true))send()};
 if(typeCh)sb.removeChannel(typeCh);
 typeCh=sb.channel('typing:'+v.kind+':'+v.id).on('broadcast',{event:'typing'},({payload})=>{
  if(payload.from!==me.id&&$('#typing')){$('#typing').textContent=(profiles[payload.from]?.name||'Koi')+' likh raha hai…';
   clearTimeout(window._tt);window._tt=setTimeout(()=>{if($('#typing'))$('#typing').textContent=''},1800)}}).subscribe();
 $('#msgIn').addEventListener('input',()=>typeCh?.send({type:'broadcast',event:'typing',payload:{from:me.id}}));
 loadMessages();
}
async function loadMessages(){
 if(!view||!$('#msgs'))return;const v=view;
 const table=v.kind==='chat'?'messages':v.kind==='room'?'room_messages':'group_messages';
 const col=v.kind==='chat'?'conversation_id':v.kind==='room'?'room_id':'group_id';
 const{data}=await sb.from(table).select('*').eq(col,v.id).order('created_at').limit(200);
 const msgs=(data||[]).filter(m=>!blocks.includes(m.sender));
 $('#msgs').innerHTML=msgs.map(m=>{const mine=m.sender===me.id,p=profiles[m.sender];
  return `<div class="bub ${mine?'me':'them'}">${!mine&&v.kind!=='chat'?`<div class="sender green" data-user="${m.sender}">${esc(p?.name||'User')}</div>`:''}${esc(m.body)}
  <div class="meta">${time(m.created_at)}${mine?(m.read_at?' ✓✓':' ✓'):''}</div></div>`}).join('')||'<div class="empty">Abhi koi message nahi.<br>Pehla salaam tum karo 👋</div>';
 $('#msgs').scrollTop=$('#msgs').scrollHeight;
 document.querySelectorAll('[data-user]').forEach(el=>el.onclick=()=>userSheet(el.dataset.user));
 if(v.kind==='chat'&&settings().privacy?.readReceipts!==false)
  await sb.from('messages').update({read_at:new Date().toISOString()}).eq('conversation_id',v.id).neq('sender',me.id).is('read_at',null);
}
function userSheet(id){const p=profiles[id];if(!p||id===me.id)return;const isF=friendIds().includes(id);
 sheet(`<div style="text-align:center">${av(p,'lg')}<h3 style="margin:8px 0 2px">${esc(p.name)}</h3><div class="muted">@${esc(p.username)} · 📍 ${esc(p.city)}</div><p>${esc(p.about||'')}</p></div>
 ${isF?`<button class="btn" id="uChat">Chat Karo</button>`:`<button class="btn" id="uReq">Friend Request Bhejo</button>`}
 <button class="btn ghost" id="uBlock" style="margin-top:8px">${blocks.includes(id)?'Unblock Karo':'Block Karo'}</button>
 <button class="btn danger" id="uReport" style="margin-top:8px">Report Karo</button>`,()=>{
  const c=$('#uChat');if(c)c.onclick=()=>{closeSheet();openChat(id)};
  const r=$('#uReq');if(r)r.onclick=async()=>{const{error}=await sb.from('friendships').insert({requester:me.id,addressee:id});
   toast(error?'Request pehle se bheji hui hai':'Friend request bhej di');closeSheet()};
  $('#uBlock').onclick=async()=>{if(blocks.includes(id))await sb.from('blocks').delete().eq('blocker',me.id).eq('blocked',id);
   else await sb.from('blocks').insert({blocker:me.id,blocked:id});closeSheet();await loadAll();render();toast('Ho gaya')};
  $('#uReport').onclick=async()=>{await sb.from('reports').insert({reporter:me.id,reported:id,reason:'User report'});closeSheet();toast('Report bhej di, shukriya')}});
}
function chatMenu(){const v=view;
 if(v.kind==='chat')return userSheet(v.other);
 if(v.kind==='group'){const g=groups.find(x=>x.id===v.id);
  return sheet(`<h3>${esc(g?.icon||'')} ${esc(v.title)}</h3><p class="muted">${esc(g?.description||'')}</p>
  <button class="btn ghost" id="gMute">Mute / Unmute</button><button class="btn danger" id="gLeave" style="margin-top:8px">Group Chhoro</button>`,()=>{
   $('#gMute').onclick=async()=>{const{data}=await sb.from('group_members').select('muted').eq('group_id',v.id).eq('user_id',me.id).single();
    await sb.from('group_members').update({muted:!data?.muted}).eq('group_id',v.id).eq('user_id',me.id);closeSheet();toast(data?.muted?'Unmute ho gaya':'Mute ho gaya')};
   $('#gLeave').onclick=async()=>{await sb.from('group_members').delete().eq('group_id',v.id).eq('user_id',me.id);closeSheet();view=null;await loadAll();tab='groups';render();toast('Group chhor diya')}})}
 sheet(`<h3>${esc(v.title)}</h3><p class="muted">Ye room sab ke liye khula hai. Kisi ke naam par tap karke friend request, block ya report kar sakte ho.</p>
 <button class="btn ghost" id="rMute">Is Room Ko Mute/Unmute Karo</button>`,async()=>{
  $('#rMute').onclick=async()=>{const s=JSON.parse(JSON.stringify(settings()));s.roomsMuted??={};
   const key=v.id==='pakistan'?'pakistan':v.id==='world'?'world':'city';s.roomsMuted[key]=!s.roomsMuted[key];
   await saveSettings(s);closeSheet()}});
}
boot().catch(e=>{app.innerHTML=`<div class="welcome"><img src="icons/icon-512.png"><h1>Gup<span>Shup</span></h1><p class="err">${esc(e.message)}</p><button class="btn" onclick="localStorage.removeItem('gupshup_cfg');location.reload()">Keys Dobara Lagao</button></div>`});

function aiSheet(){sheet(`<div style="text-align:center"><div style="font-size:52px">🤖</div><h3>AI Dost</h3>
<p class="muted">AI Dost jald aa raha hai. Asal AI ke liye alag API kharcha lagta hai, is liye pehle doston wali chat chalegi, phir AI Dost lagega. Jhooti AI nahi dikhayenge.</p>
<div class="chips" style="justify-content:center"><span class="chip">😂 Joke sunao</span><span class="chip">📚 Homework help</span><span class="chip">💕 Shayari</span></div></div>`)}
