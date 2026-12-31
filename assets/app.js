(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
/* outbound click tracking */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-out]');if(a&&window.gtag)gtag('event','tool_click',{placement:a.getAttribute('data-out'),link_url:a.href})});
/* a click anywhere on a tool row opens that tool's page */
document.addEventListener('click',function(e){if(!e.target.closest||e.target.closest('a,button,input,select,label'))return;var r=e.target.closest('#rows tr[data-g]');if(r){var a=r.querySelector('a.nm');if(a)location.href=a.href}});
/* market board in the hero */
(function(){var el=$('#mb');if(!el)return;
var H=['2026-12-25','2027-01-01','2027-01-18','2027-02-15','2027-03-26','2027-05-31','2027-06-18','2027-07-05','2027-09-06','2027-11-25','2027-12-24'];
function open(){var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
var d=p.year+'-'+p.month+'-'+p.day,m=(+p.hour%24)*60+ +p.minute;return p.weekday!=='Sat'&&p.weekday!=='Sun'&&H.indexOf(d)<0&&m>=570&&m<960}
var L={SPY:'S&P 500',QQQ:'Nasdaq 100',DIA:'Dow',IWM:'Russell 2000'},done='';
function draw(j){if(!j||!j.q||done===j.updated)return;done=j.updated;var q=j.q.filter(function(x){return L[x[0]]}),o=open(),dt=new Date(j.updated).toLocaleDateString('en-US',{month:'short',day:'numeric'});if(!q.length)return;
el.innerHTML=q.map(function(x,i){var c=+x[2]||0,u=c>=0;return '<div class="mc '+(u?'up':'dn')+'" style="--i:'+i+'"><small>'+L[x[0]]+' <em>'+x[0]+'</em></small><b data-v="'+(+x[1])+'">$'+(+x[1]).toFixed(2)+'</b><span>'+(u?'▲':'▼')+' '+Math.abs(c).toFixed(2)+'%</span></div>'}).join('')+'<div class="ms '+(o?'':'cl')+'"><i></i><b>'+(o?'Markets open':'Markets closed')+'</b><small>Prices as of the close, '+dt+'</small></div>';el.hidden=false;
if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
[].forEach.call(el.querySelectorAll('.mc b'),function(b,i){var v=+b.getAttribute('data-v'),t0=null,from=v*0.985;function step(t){if(!t0)t0=t+i*140;var k=Math.min(1,Math.max(0,(t-t0)/900));k=1-Math.pow(1-k,3);b.textContent='$'+(from+(v-from)*k).toFixed(2);if(k<1)requestAnimationFrame(step)}requestAnimationFrame(step)})}
try{draw(JSON.parse(localStorage.getItem('estTape')||'null'))}catch(e){}
fetch('https://everythingetfs.com/data/tape.json').then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.q){try{localStorage.setItem('estTape',JSON.stringify(j))}catch(e){}draw(j)}}).catch(function(){})})();
/* submit form */
(function(){var f=$('#sf'),m=$('#sfm');if(!f)return;f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('button');b.disabled=true;m.className='full sfm';m.textContent='Sending...';
var g=f.getAttribute('data-gas'),sheet=Promise.resolve(false);if(g){try{var o={};new FormData(f).forEach(function(v,k){if(k!=='access_key'&&k!=='botcheck')o[k]=v});sheet=fetch(g,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o)}).then(function(){return true},function(){return false})}catch(x){}}
/* the sheet runs the directory, the email is only a notice: either one getting through counts as sent */
var mail=fetch('https://api.web3forms.com/submit',{method:'POST',body:new FormData(f)}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){return j.success?'':'HTTP '+r.status+' '+(j.message||'')})}).catch(function(x){return 'blocked or offline: '+(x&&x.message||x)});
Promise.all([sheet,mail]).then(function(r){var why=r[1];if(why){if(window.console)console.warn('Submission email failed: '+why);if(window.gtag)gtag('event','submit_email_failed',{reason:why.slice(0,100),sheet_ok:r[0]?'yes':'no'})}
if(r[0]||!why){f.reset();m.className='full sfm ok';m.textContent='Got it, thanks! If your tool passes our checks it will show up in the directory within about a day.';if(window.gtag)gtag('event','generate_lead',{form:'submit_tool'})}
else{m.className='full sfm er';m.textContent='That did not send ('+why.trim().slice(0,100)+'). Please email Business@TopDividendETFs.com instead'}b.disabled=false})})})();
/* search box */
var qi=$('.q input');document.addEventListener('keydown',function(e){if(e.key==='/'&&qi&&!/input|textarea|select/i.test(e.target.tagName)){e.preventDefault();qi.focus()}});
/* directory filters */
var app=$('.app[data-live]');if(!app)return;
var rows=$$('#rows tr[data-g]'),feat=$('#feat'),cnt=$('#cnt'),none=$('#none'),sel=$('#gsel');
var home=location.pathname==='/',isFor=location.pathname.indexOf('/for/')===0,isGoal=location.pathname.indexOf('/goal/')===0;
var st={w:($('.tabs a.on')||{getAttribute:function(){return ''}}).getAttribute('data-w')||'',g:(($('aside a.on')||{getAttribute:function(){return ''}}).getAttribute('data-g'))||'',q:''};
if(isFor)st.w='';if(isGoal)st.g='';
function top(){var el=(st.g||st.w)?($('#rows')||app):app,hd=$('header'),off=(hd&&getComputedStyle(hd).position==='sticky'?hd.offsetHeight:0)+10,y=el.getBoundingClientRect().top+pageYOffset-off;try{scrollTo({top:y,behavior:'smooth'})}catch(e){scrollTo(0,y)}}
function apply(){var P=$$('aside input[data-p]').filter(function(i){return i.checked}).map(function(i){return i.getAttribute('data-p')}),q=st.q.trim().toLowerCase().split(/\s+/).filter(Boolean),n=0;
rows.forEach(function(r){var ok=(!st.w||r.getAttribute('data-w').indexOf(st.w)>=0)&&(!st.g||r.getAttribute('data-g')===st.g)&&P.indexOf(r.getAttribute('data-p'))>=0&&q.every(function(w){return r.getAttribute('data-s').indexOf(w)>=0});r.hidden=!ok;if(ok){n++;r.firstChild.textContent=(n<10?'0':'')+n}});
cnt.textContent=n+' tool'+(n===1?'':'s')+(st.q?' matching "'+st.q+'"':' · well-known first, then A to Z');none.hidden=n>0;feat.hidden=!!st.q;
var c={};rows.forEach(function(r){if((!st.w||r.getAttribute('data-w').indexOf(st.w)>=0))c[r.getAttribute('data-g')]=(c[r.getAttribute('data-g')]||0)+1});
$$('aside a[data-g]').forEach(function(a){var g=a.getAttribute('data-g');if(home||isFor){a.classList.toggle('on',g===st.g)}if(home){var e=$('em',a);if(e)e.textContent=g?(c[g]||0):rows.filter(function(r){return !st.w||r.getAttribute('data-w').indexOf(st.w)>=0}).length}});
if(home)$$('.tabs a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-w')===st.w)});if(sel)sel.value=st.g}
if(home)$$('.tabs a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();st.w=a.getAttribute('data-w');apply();top()})});
if(home||isFor)$$('aside a[data-g]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();st.g=a.getAttribute('data-g');apply();top()})});
if(sel)sel.addEventListener('change',function(){if(isGoal){var a=$('aside a[data-g="'+sel.value+'"]');location.href=a?a.href:'/';return}st.g=sel.value;apply();top()});
$$('aside input[data-p]').forEach(function(i){i.addEventListener('change',apply)});
if(qi){var f=qi.form;if(home){f.addEventListener('submit',function(e){e.preventDefault();app.scrollIntoView()});qi.addEventListener('input',function(){st.q=qi.value;apply()});var q0=new URLSearchParams(location.search).get('q');if(q0){qi.value=q0;st.q=q0}}}
if(st.q||home)apply();
})();
