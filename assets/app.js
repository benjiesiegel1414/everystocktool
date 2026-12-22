(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
/* outbound click tracking */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-out]');if(a&&window.gtag)gtag('event','tool_click',{placement:a.getAttribute('data-out'),link_url:a.href})});
/* market strip */
(function(){var el=$('#tape'),mk=$('#mk');if(!el)return;
var H=['2026-12-25','2027-01-01','2027-01-18','2027-02-15','2027-03-26','2027-05-31','2027-06-18','2027-07-05','2027-09-06','2027-11-25','2027-12-24'];
function status(){var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
var d=p.year+'-'+p.month+'-'+p.day,m=(+p.hour%24)*60+ +p.minute,open=p.weekday!=='Sat'&&p.weekday!=='Sun'&&H.indexOf(d)<0&&m>=570&&m<960;mk.textContent=open?'Markets open':'Markets closed';mk.className='lv'+(open?'':' cl')}
status();setInterval(status,60000);
var L={SPY:'S&P 500',QQQ:'NASDAQ 100',DIA:'DOW',IWM:'RUSSELL 2000',TLT:'LONG BONDS',GLD:'GOLD',IBIT:'BITCOIN'},tr=$('#tpt');
fetch('https://everythingetfs.com/data/tape.json').then(function(r){return r.ok?r.json():null}).then(function(j){if(!j||!j.q||!tr)return;var dt=new Date(j.updated).toLocaleDateString('en-US',{month:'short',day:'numeric'}),h='';
j.q.forEach(function(q,i){var c=+q[2]||0;h+='<span><b>'+(L[q[0]]||q[0])+'</b> '+q[0]+' $'+(+q[1]).toFixed(2)+' <i class="'+(c>=0?'u':'d')+'" style="font-style:normal">'+(c>=0?'+':'')+c.toFixed(2)+'%</i></span>';if(i%3===2||i===j.q.length-1)h+='<span class="asof">Prices as of the close, '+dt+'</span>'});
tr.innerHTML=h+h+h+h}).catch(function(){})})();
/* submit form */
(function(){var f=$('#sf'),m=$('#sfm');if(!f)return;f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('button');b.disabled=true;m.className='full sfm';m.textContent='Sending...';
var g=f.getAttribute('data-gas');if(g){try{var o={};new FormData(f).forEach(function(v,k){if(k!=='access_key'&&k!=='botcheck')o[k]=v});fetch(g,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o)})}catch(x){}}
fetch('https://api.web3forms.com/submit',{method:'POST',body:new FormData(f)}).then(function(r){return r.json()}).then(function(j){if(j.success){f.reset();m.className='full sfm ok';m.textContent='Got it. Thanks! We will review your tool and add it soon.';if(window.gtag)gtag('event','generate_lead',{form:'submit_tool'})}else throw 0}).catch(function(){m.className='full sfm er';m.textContent='That did not send. Please email Business@TopDividendETFs.com instead'}).then(function(){b.disabled=false})})})();
/* search box */
var qi=$('.q input');document.addEventListener('keydown',function(e){if(e.key==='/'&&qi&&!/input|textarea|select/i.test(e.target.tagName)){e.preventDefault();qi.focus()}});
/* directory filters */
var app=$('.app[data-live]');if(!app)return;
var rows=$$('#rows tr[data-g]'),feat=$('#feat'),cnt=$('#cnt'),none=$('#none'),sel=$('#gsel');
var home=location.pathname==='/',isFor=location.pathname.indexOf('/for/')===0,isGoal=location.pathname.indexOf('/goal/')===0;
var st={w:($('.tabs a.on')||{getAttribute:function(){return ''}}).getAttribute('data-w')||'',g:(($('aside a.on')||{getAttribute:function(){return ''}}).getAttribute('data-g'))||'',q:''};
if(isFor)st.w='';if(isGoal)st.g='';
function apply(){var P=$$('aside input[data-p]').filter(function(i){return i.checked}).map(function(i){return i.getAttribute('data-p')}),q=st.q.trim().toLowerCase().split(/\s+/).filter(Boolean),n=0;
rows.forEach(function(r){var ok=(!st.w||r.getAttribute('data-w').indexOf(st.w)>=0)&&(!st.g||r.getAttribute('data-g')===st.g)&&P.indexOf(r.getAttribute('data-p'))>=0&&q.every(function(w){return r.getAttribute('data-s').indexOf(w)>=0});r.hidden=!ok;if(ok){n++;r.firstChild.textContent=(n<10?'0':'')+n}});
cnt.textContent=n+' tool'+(n===1?'':'s')+(st.q?' matching "'+st.q+'"':' · well-known first, then A to Z');none.hidden=n>0;feat.hidden=!!st.q;
var c={};rows.forEach(function(r){if((!st.w||r.getAttribute('data-w').indexOf(st.w)>=0))c[r.getAttribute('data-g')]=(c[r.getAttribute('data-g')]||0)+1});
$$('aside a[data-g]').forEach(function(a){var g=a.getAttribute('data-g');if(home||isFor){a.classList.toggle('on',g===st.g)}if(home){var e=$('em',a);if(e)e.textContent=g?(c[g]||0):rows.filter(function(r){return !st.w||r.getAttribute('data-w').indexOf(st.w)>=0}).length}});
if(home)$$('.tabs a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-w')===st.w)});if(sel)sel.value=st.g}
if(home)$$('.tabs a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();st.w=a.getAttribute('data-w');apply()})});
if(home||isFor)$$('aside a[data-g]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();st.g=a.getAttribute('data-g');apply();if(innerWidth<800)app.scrollIntoView()})});
if(sel)sel.addEventListener('change',function(){if(isGoal){var a=$('aside a[data-g="'+sel.value+'"]');location.href=a?a.href:'/';return}st.g=sel.value;apply()});
$$('aside input[data-p]').forEach(function(i){i.addEventListener('change',apply)});
if(qi){var f=qi.form;if(home){f.addEventListener('submit',function(e){e.preventDefault();app.scrollIntoView()});qi.addEventListener('input',function(){st.q=qi.value;apply()});var q0=new URLSearchParams(location.search).get('q');if(q0){qi.value=q0;st.q=q0}}}
if(st.q||home)apply();
})();
