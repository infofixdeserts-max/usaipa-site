/* Cookieless totals only. No cookies, no IDs, nothing stored on the device. */
(function(){'use strict';var C=window.SEO_OPS||{},A='https://abacus.jasoncameron.dev/hit/'+encodeURIComponent(C.ns||location.hostname)+'/';
function hit(k){try{fetch(A+k,{mode:'cors',cache:'no-store',keepalive:true,credentials:'omit'}).catch(function(){})}catch(e){}}
var d=new Date(),day=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
var p=(location.pathname||'/').toLowerCase().replace(/^\//,'').replace(/\/$/,'');p=(p===''||p==='index.html')?'root':p.replace(/[^a-z0-9._-]/g,'-').replace(/-+/g,'-');
hit('d-'+day);hit(p);
function ev(n){hit(n);if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:'click-'+n,title:n,event:true})}
if(C.goatcounter){var s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.setAttribute('data-goatcounter',C.goatcounter);document.head.appendChild(s)}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-track]');if(a)ev(a.getAttribute('data-track').replace(/[^\w.:-]/g,'-'));
var m=document.querySelector('.menu[open]');if(m&&!m.contains(e.target))m.open=false},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var m=document.querySelector('.menu[open]');if(m){m.open=false;m.querySelector('summary').focus()}}});
document.querySelectorAll('video[data-film]').forEach(function(v){v.addEventListener('play',function(){ev('film-'+v.dataset.film)},{once:true})});
})();
