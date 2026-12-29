
/* ============ IQ FEATURE PACK 1 · js (additive; needs the one-line __IQAPP hook for the jump-to-lesson / jump-to-word features) ============ */
(function(){'use strict';
if(window.IQFEAT)return;window.IQFEAT=1;
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const h=(tag,a,...kids)=>{const e=document.createElement(tag);for(const k in(a||{})){const v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}kids.flat(9).forEach(c=>c!=null&&c!==false&&e.append(c.nodeType?c:document.createTextNode(c)));return e;};
const APP=()=>window.__IQAPP||null;
const mkHue=n=>{try{const M=APP().MK;return M[((n%M.length)+M.length)%M.length].h;}catch(e){return 230;}};
const AR='إقرأ';

/* ---------- ghost letters, built exactly like the lesson card builds them (one back layer + one faint front layer) ---------- */
function bnFirst(b){
 b=String(b||'');const i=b.search(/[অ-হড়-য়]/);if(i<0)return '';const r=b.slice(i);let g='';
 try{if(window.Intl&&Intl.Segmenter)g=new Intl.Segmenter('bn',{granularity:'grapheme'}).segment(r)[Symbol.iterator]().next().value.segment;}catch(e){}
 if(!g){const m=r.match(/^[অ-হড়-য়](?:্[ক-হড়-য়])*[া-ৌৗঁ-ঃ়]*/);g=m?m[0]:r[0];}
 return g;}
const gs=(cls,t)=>h('span',{class:'ghost '+cls,'aria-hidden':'true'},t);
function addGhosts(card,list){
 card.querySelectorAll(':scope>div.ghl').forEach(n=>n.remove());
 const back=list.filter(Boolean),top=back.map(g=>{const t=g.cloneNode(true);t.classList.add('gt');return t;});
 const layer=(c,l)=>{const d=h('div',{class:'ghl'+c,'aria-hidden':'true'});d.append(...l);return d;};
 card.prepend(layer('',back));card.append(layer(' gt',top));}
const bglOn=()=>{try{return APP().P.prefs.bgh!==false;}catch(e){return true;}};

/* ---------- watch the page for the cards we dress ---------- */
let ra=0;
const mo=new MutationObserver(()=>{cancelAnimationFrame(ra);ra=requestAnimationFrame(scan);});
function scan(){
 document.querySelectorAll('.rvcard').forEach(dressReview);
 document.querySelectorAll('.mkcard').forEach(dressMotiv);
 dressMenu();timerWire();}

/* ---------- 1 · review word card ---------- */
function reviewWord(name){
 try{const R=window.IQR;if(!R)return null;
  const c=R.collect().list.find(o=>o.w.w.toLowerCase()===name);if(c)return c.w;
  const t=R.wotd();if(t&&t.w.w.toLowerCase()===name)return t.w;}catch(e){}
 return null;}
function dressReview(card){
 /* the app paints the card with replaceChildren(): a bare "null" text node appears when the lower block is empty */
 [...card.childNodes].forEach(n=>{if(n.nodeType===3&&n.textContent==='null')n.remove();});
 const wd=card.querySelector('.rvwd');if(!wd)return;
 const name=wd.textContent.trim(),bn=card.querySelector('.rvb p.bn'),btxt=bn?bn.textContent:'';
 const key=name+'|'+btxt;
 if(card.dataset.iqx===key&&card.querySelector(':scope>div.ghl'))return;
 card.dataset.iqx=key;
 const w=reviewWord(name);
 if(w!=null&&w.i!=null)card.style.setProperty('--h',mkHue(w.i|0));
 const bl=bglOn()?bnFirst(btxt):'';
 addGhosts(card,[gs('ar',AR),gs('',name[0]||''),bl?gs('bn',bl):null]);}

/* ---------- 2 · motivation card ---------- */
function dressMotiv(card){
 if(card.querySelector(':scope>div.ghl'))return;
 addGhosts(card,[gs('ar',AR)]);}

/* ---------- 3 · tapping hands for both bars ---------- */
const HAND='<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAACQCAYAAAD+4c5bAAAycUlEQVR42u19eZidV3nf7z3nW+6dO4tmJFmyJUvyDpKNsbEB4xiDsTFQTCBwp4EEEgIprSklSUnTtITRBGjSJqVkaVOetiRAkoY7NE+hxAGc4DiAscHY8iJZlq19nxnNcrdvPeftH+f77v3uOqORbJQ88z2Pnpm5utt3fufdfu9yCACYWRCRnmUeXlM+/X7E0T2UH1nnxxzXynO712/a9nkiejB5LhERY/V6YS6emBAAED778G3q6FOP8ondzMeeYj6+m3nuMPORJziaO+lXg+izJ3ftKjAzMTOtrtwLc8nJBx/kYN/3bhBu7n6Zc7fF9bpmFXM8sBY69FnXFhnHd9u5tRtfveAMbRseGvzLnQA9+OCDq6v3AlzEn/ucre686RtyePAOValGAGwCgwtjUAOjEPPHoGaPMYKKCq+5wyoH0bs3X3zxXzCzJCK1uoTn9xJ4x5veDileH1dqmgHb2AkAWoG0AuWHIYdGSahY5GefY9fNf4yZc0SkVlXXCwBILQrfK90cGRQAEAFgEBhSR2BnECJXgDWyTvDMQQzE1Rtm5iuvBABMTYnVJTzPgKiF2Y0gAnFT+xAAZoJWMSAlWNhgJw8pLXbmjwhfYy0AoFhcXcHzDUi8OG2DCJpBBCMlDAKrEMTaCI6QYOlA5AdZRmXkZp/btrp0L5SElM/ErBSMziIQM4gIFAcgViCOE+vPgOWCBMGtn3kFAGDnztV45DxfFgX1w/CrNwnLBjODG+4Xg/0qiAkI62BpQytFwpFwde2lzGwRUczG6qwCc74khBAfIK8CRQKs4iRa1GAAFPmg8ilIywFUDParBE2QWl1V3vu9K5LIctXTOp+AaBLHVHUBFNQIlgMigiACiMB2DpQfBlfPgOaOGnuvlLYKhSF3cealxtPasQrI+QSkUqkdDAIflrdAWJwGwjqgIlDkAeUZ6FPPgRdPAbYDEhJaKUYuD+Lo5tXlewFsCCSfivygyiNikPwKI6iQBoOYIWwH5OQBKdGIU9hYDSntmxPXV68u43mUkJMzx4+Hfr1GAMh2wUKALBeisAaUGwKEALQ2QBhQCLECpLhm8f4/WEtEvBqxn0dA9j5+tBKF4SmoCMLJMUkLws0b30krgDWyThQDgsMI0nY35/PrtjOzWI3YzyMgH/z81yq+551CFAAACyeXSEOiiYQE7DzgFgBnAEQCBCgUCoJt5xoi0li/flVCzpsNAVDz6kHseyB3CDKXB0gknFZCpLA20qIisArBJEkww7HtexYeu/8JuvH1P1xdyvMkIQAhImcmCjxoZsByAGZw6IPri9CVM81/tQVwHENIKeAHjFzubU5c/8bR2dnNJiSZWFVd5w4IQ7ruk4EfQHlVIKhB1+bB9TI49AEdg3ViRywHwnGNGpM2IWaVz1ljhZn9rwUA7FiNSc4DIACNbPjB3GJF6SgUOgyYVWy8KxKAsIz76xYgnFzymJ2AIgEpOB9V3w0SQHF81QU+H4AMv+3ndy1UKs8KFRFIsMwNghwXIjcA4eRAtgtKonfYCSgkAAgBTSRj7zbW6jIiMPOq2jonQCYmIC4j4QcK3wtqFePZ2i7IMV4VLBcQlvlpJwa/6YERQNp2rJHo4K43mgdX1dY5AbJjR5EARiTtb87MzkLHUZI9TAJBIQDbBaTdfCz1wIgAkgzLgirPvs2ktlbV1jkBUty9nQFg43WvffzM/HxF+XUBVozIByIP0DEaAIESVYUmIGABxRCxf+vRo0euWlVb52pDJicZAF39E3ce9oL40ahWBkhoCMuoKOkkIboGVASo0ICkY/M7awJDOUMDI0MLB8dX1dY5AkIAl4pFQURKSefB8twsoGITj0jLPEvHQOwbAFQERAE49IA4bgSRDMCJ6m9lZgu0qrbOyctKixXWXHzZ9+fLFdZBXXAUAJEPxGbxOQyhwwA6qEP7NXBQh/Jr0H4NULEgxbCgbpw+tO9aApiZV9XWSgHZvXs3A8Dmu976hB+q0zrwiLRiaAVOANCRD6gYJC1QfghiYARiYBiQNrRfJ8SxsocHHXfx5HsAAFPjq2prBVd20Ygsmx/5/V/95stecuUb3XWXKFZK6tADWQ7IzYNsFyBp7Enq+pIAVIS4tqit/IDwInp2/uV33biJqL5amL1SlQWgVCoKjiMolt/06nUgDsFaQbh5iKExUG4Y0Axdm4euzoP9KhD6Rq2RgBwYFsqrs03qanffU68xUrJKy68YkPTiwprvnllYjHQUCrJskJODDn3ElTNQXtmUCFk2AALrGKwVEAem0jE/pK28Q4Oovg9GF65Kx0pVVlKOxU8zO/iTT31/+zVX3ajdgoaUguMI0smBBBmiUaskQBSAlCASADM0MwtLktI0L694zY2Uzx9Ke09Wl/osJYQIXCoV5bVEIZz8fXEUAipkMMPKD4KEgPbrhgEWFig/DBoYAbmDJnnlFiCcPEFDy7w9Gp3ce7d556lV434uKgsAYmf06zOzZyJoJSgRHwAQ7gDEwAgoN2geC+tgvwquL4L9ClhFJn5RGsJffP9B5hxoXK/m3FcISLFY0gCw712/8Ph8pfqUZE0cR7rJa0kTLAZ16OocVL1sAsREhREYIEmImYWOXjX03FO3marGVeO+IkCIiEulohwnCrWd/zPf8wBWzEolRCIBcQBAg5yciUUGR0GFNaD8kGGHCQRpaXItDMbz7zXvvGrcV6yyikVDNoZDW75y9MSpOQGWKvTNgqrYlAQRmRyJnUt0XNiI6hvBSRTDjoO3MvNlRJN6NXJfISBEk3piAuKmt40f8SL9dR34INaaEyBM80gCTlgHosDwW1oDcWT+k4jAQgtXjvr7H1s17udq1E2OBKChdV+amT2jwVroKGiC0eE5J2ttu83fhcVgZq7N32Mo+9UKxxUDUhwvaQbounf+s79bqPkPSWLiOFLQmeRUM5Q0GNg5k2tvIiagmHS98hPPPrHrciLi1aqUFQJCIJ4qFQURxewMfKFeqYDApKKgEbS0CEia5mXdkBAWggChCnl72Jk/8EYGaLUqZYWAZF1g6+V3l6bnyoelIKGjUKMRl2TWVisgrAGsGo9TWgjhOhig6B4iwatVKecACBFxqViUV199dTnQ+JKOQggw6yg0aa1UVTGMUQdMnAJuqi0hBTQhx+q2Q089up1MomRVba0EEAAolowLXB/Y/MWZMwtVAksdh9xq2BOjLp3k7bhpW4QkkKWGx4aGrOkDvwwQAztXV/1sAWFmmpiYENhpykNf8bbx5+qh+qYgAFppZp3pLEz7RlRGlWXUmZACEDwA/91P/ejRl67GJP0vqxsYSVKJJwFMAOLLxaJUAyNf9LzgnbbjCB2FkE6+TW0lQWNKr1AiLcIiCFePjg0XKqee+TRJ66ewc+dZTRVKWh4oY+D0P9bEl9V+40Skjz583+aDD39nTBWG6q/74K8fIaLw6Xvv/fZ85bk9F1+U267iWMPpsstZA0qZogjLbdgUtmxBsaUvGpTv2PV//+QX6Z6f/R8PvA4WgHhJMCYmutL3PDEhsHMn/rFR+9QORv30oVtP79875B144v15od86Oze/B2s2/q+b3/ur//3gV//oN7dtWvsbUaSVNTAkSYjeDdEEwMoZUIig/RoL5fP0iZP+7MClb9rxujd/54GJCev1k5NxL7UJIhDAMz964CZZn9kuydLOyNqZ3LYbH6ehoWnzvAlBNKn/UQGSqg8++PjLtbR+F4WxuhDiYhx85KZgcQEnDu3HMU/81m2/8Otfqnz3Lx4pDBUG2c5BOpkZKWl8whk11gDFAlhB1xe10KHY+8y+g/WNL3v7K+58y5OlImRx+wTTZHNRS6WiHB+fUoDAM3/2Ozs3rh3+tULOzWkwwkhBg04iP/zX1tYbfn/w0sufmJiA2LmTuZ8a+4eS36d0h/H89A0qmP+ahNoMZqCwDuGzD7NUodZa8f5dP7TKo5d94obtV19pq+r7YkXKyg9KQ80vAbmVA6Rlciehp+NqWTy/f/8Zb+iSe28q/osSoDABiJ2lImH3dqbJSX3/X35h7ZV6/r9dvG50XLoD0EQKDGIdE0chWdCoa6sqL7ny3sGX3PIlnviE2AlgcrJVWnhiQmDHHqLxKQUAXCpJFIt8oao6Mx3u0N+50fDVf2WPrLlDHdkbgbWAVsTlaUEqhooj9sqL/NgPH/Gve8t7SsPe9M9Iy7bEwCARie4gcNtP6QKswKEHFQY6WJwXBw48r8/Uoz+46JVv/i87brv7MLTRXj/4wu/dvn6IPrNt25YbAaGU1kJYNpGQptZYxRz6ngrKC5ZtOwiHL/n0yI13fhxgPDAxYb0O0AAwtWcPjU8lQDC7JKwAyZAdBggTE0STF5a6MyrriQc2q4sve5psd1jPnwSBSQc1YHEa9sAQYq8C1sx7H32Iavl1sy9/+fUjVlC2xcCw6RnRuhOMbuCktErow6/XWfl1qs1N4/CJk3Nk5f4+PzT6TGHAfdnI6OjdYxvWWTqMFYQlhWUbz01IMFlgIojYByJfB+V5sFKigsIfTl9+88S1W7bMZW/QP7r7qvr+J+8lHd+llD5luYO7nA2bvjpwzWu+A2iUikX5T7/yFcXMFw4gtSfu2+xuvOYp6eTXxHMnWAhBOvSBhZOw8oNg1ojrFZTPzPKze5+h7bfdjUK0CJErQOYKQL+bSe1K9m8wOPAQhSEzsyYdS8kaMj8A5PNAEEFprYWTFySlqbwXxiHU7pABJ/JBfhkU+Rx7VabAF8emzzy7UPX+55lT0w8tLJyOtl151R3bNm/+2Jq8sy7SGm4uBxChXPW0r+hrp2nk0y9749sfBUDcQ1rS9POLZX8IAGYfvm94cOtLfuTmnCvj2eOaLFtQ6IMXTkAURkDSQVw5Ax2GeObxRzl/yWV0xeaNYK0gCyMg0T5+JiMm3Sj7BCSOAjOTC2ApLa1Zm6oWaQnp5Iw4STvpezTEJecGQSTBRGAVQ9TngciDCgPFfl3WFuZx/MQJhIGPLVu3ws0PQo6sVc7IWhKWwyoOgdqClMrHc3v21ubhfOq2ez/522GtghIgUSqiuHs7Y8cewviUTu9sYgJi544SvdAxEKXeR/34vvvzhcKdava4IiEl/DJ0ZR7W0AhguUb3V4zHdeT4Sdz8E7dD6BAyPwRhu81Kxm5SIUTTw2bd0mPCSoFVBNYaJISpkpSy+X72QEOqwADnhgAhQdBGfWkFqs8DfgU6CnXg1VkFgTRjQGKVW7NOOGs3kiYL5OTAJKDjiC1vUauFk/Lw3j04Nj1736bb3zZx5avf8ig4btlYvHh0LYY3xUS02JCaUknS+Lh6oQCRRKTqx579bH5k5KPRqUPKAkvtlQG/Cjm81pSPgsG1BSycPokf/v0DuOn2N2BkzRqwtGDlB5sAZCUi0fumryT5T+aknUFlgEnJSspOjEiahXJNqWMGbBfsDACsDKMMgmYNqi0A9QWwjlFbLHNQr2FodJTcNeuh3QIEETg3ZAoxQNBMEOVTrKoL+vT+Z+TuPc/U2R3485FLr5xSwjmh5068auuWLW8bGh68STMHljPwhBweva/w8ru+TERlnoDAEq72OQESH3765+XImj8OZk5oG0rwwmmQIIjCmmRBCRx6iBbP4OFvfwuXbLscV2y/FnEUwR5c0xqDpKpGWI2d3WrckaR8wz6aNAHIybfuWCBptTPVk4mcQWsG1ebA9XlopRAFIVzXAfJDQH4kAVACdg6UNLSyisHzx8GBrxamT8ry9AnMV+uwc3n/4vXrc8Nr1kCBIISAJEBpRiTdZ53N23/DvfxlUy9EfGMBU2b9SB/U5TNKWrZQc9PwFs5gaOPmzAoyyHZhOS4u2bINlfk5sDY6X8cRhOM0SF4jGVansc9KjxAGNBV1qrgsY5zyY8ljBJjcS2yZUYSWDZIWhLTBuSEIHQNeBW4+D9YagjUIDCZh1FxQM/NchACcAjC4FhSdkIPrLmJ3cEiPRZEUQA5CKOXk4LguEQkwa1a1KmRQvSY6tKtUfez+zxZuuPPfElFwPkERjRKd/MhzHAXzlqrRzKF9bOcLpoa3oVGSuizLxtj6DQjDAFEQQAgCx2EzDZK0Urda8kQNcfbvjErLSlaW0EnVWwuaiZjpGKQjUFAH/JqpeLEcsFuAyA+aVwgBkhZYczItLwGCGTpWgFcGWS5gu7ClJHegIO1cDsJ1OTc4JN38gBT5YYHhiwSt2SQHNmyRcmhUB76nB+qnf+nMQ1/94hHm/M6dO8/btG8LmDTLtG7LKblwbPepJx+5PVZK58fWSk5VAjcNNVkOnFwOYMCr1zC8ZhQqjiDTRU24q3THMwAWNiBtcMIAk4ogVFKhIq1MppHbvDJKehzthD1uA6WBkwb8ajLNyDIDDtwBcGKPKPZNvkYFgI7MvBbLBZMFRB6E5UDHESQYVmHQqHKtjQTlh0HuIFgIsBqEnRsSQ9LCwsypaGwI4+LRb9Qmf/OTv7Bjxx7JgD7XcYeCCFwqQhKRfuib9z1+8sBz2HLlS2C4PdmiPQCApAU3n0ccRahVyiApjepSUSIdorFoTALsFEBODmTZkCKZVmfloKXdBDop1u4ZVKqwTZVR299oFPFR7BsnRFqJO87JQLYaKH0frUwcE6ftFGx68t28qZxxchD5IZA7AFYKFFZBSQ6I7Rys9VtQGFtnL5SrccGbe7+394cfGh+fUjgPUiIIwPgUtLBd1OdnXnrlddcDA4PNZs+2fBOTgO3mwKxRnp8zAwUA6DhqPpkZLG2wWzCAJfkSAxMZx8pywI32atmprrKjNVNKH93uN3mSCs1CI5EkEq1OBDJqMHW/4xCkIkA3271JSKMXko1CRNBxBPLKZkprAoq9bhPcoSHhVyscnXr+t5h5GxGdc/JNfMKU5vBDX/3zzRs3brhp6KJLAJaC0M3GJncoJUbG1qKyMN98Stxsn9bSgbZyIB0DoQcReWagZliHiDyzK5kTw5/YHWoTgJZJ2zAeWaOqpYtW0NoU7em46WJ3k7i+jAKaLeDphG8ChJDQmo3NCepGWtxB5EfXC7Zs7WpvtPL433wSzISd55aiFjt27CEAyM8fftPWzZvWamFriCT0br8BIQAdgeMIF226FL7vIQoCkBCJx6WMmrJyEGADQtq524g9FEiFEFHdAEatPFdjA1AbMInq6XTX2tRXFJjsJatO3LpJTBqvqrh1JFXiYms2DgEJAU0SHBk1x9IGcsMYGB4Wdc9nrsz8dHVh5uU0eW4palEcn9LMLIZc8b6BQgEQkhuRNWfvm8CBB/hVaKUwPDoGy7JRq1YghASzBschWCYeVuSbBYzDpJ06NKWmaUlqVn10A6PDZFAT2J5MZvJQ0qDasvjcBew0ttHK9L7EUXMwApkoRyTOBEGbHnJpAVEAoSKwW4CdHyQrl9c5jix5Yu/PAMDUOTS8CgL4ya/9ySvzlrwl1GCRL4jY94yHkv3iOoY/dxonDh5AtbyIfGEQF12yGYHnGYECJ7vMAqk4kYw4oUpSO58Eg1plone08l49gUkeiMNMMUXmZ2IDWMUwZa9LrAm3pp6JCBwF5jtSogKhkbLAxmHjZlWICo3naOeRGxwkpRTCuem3M/Pg+PjUik+OEACQCyo/Ozo0YDmDw/rM8SO0f9cPANtpix0IuTXrEMcRnt31GJ55/FEMDo8gjhMeioThlVQIwHTpckoWcvPGzKJGTVA4qzewtN7vUF2tz+coBMchdOg3GAYsY2mYAAYbbzGZokdBDRTWEo8xYSuYzb1GAQQ0YA4pELAcFrF3eTx98FbzjivriREHDx5ck5d4E0kHtfIiHdj1KLa+7GZjuFrKeQQoV8DWG2/BDbe9Ho5jY352GqHvIwqj5MtqUOiZaBnUapQTgJAGtI0ZKj12bj9gUhXY/qLk/YgEWEVGUnrZji5vTCDjnGSDWa2SOfiJ1Ahhsl9sXH22HDAIdn5AF1yLKseef4PBY4Uqq7rrge22JS5VAPbvfkK85NW3Izc8nIzN6PRAmAn26EW44vqbsHHzVgReHVEUGveXk4XW2vQhJq4nZ4FJk1npHEfq4TVxj8xjI+YITXTOOlGNiWckCAwGQRhJbKkh66W7KKM906bWjK1RcVLSZEbmijR2ioxDA2lBJKyAqle3m1KllZXNioKlb3Ys4Zw4fJBlroChizeDvXoSoTRyismXS2IICLDlYGBwELbjwqtVE0CMR9Lgp6TVdbE5tStaoSPy7GavucvfoKRHxWuqMCJQI+Dkpl1riW96uLyNt07ugbJOjTbxSsOeGJsDrYwECWkSWUIAcXj5SeaC0W5nb0eEYD2koojPTJ/kbS/ZAURhEm23bSKtkwlAMaACkFYQUkJICa9WbaZnzXlJxv0kafiwbgKQToNoDGnuY9Tb8Wq3CxkGmaQESdFcPKW6GPHOIJQbSgvJjElq1Q5aNYSQGtSQsYcspJmKBEAS1g4BQyv2sty1G3bt37eXBgaHxfDateA4agpw9ia0SlxYo5J0bDgh23aaa8dZEjEhBqlJ6HVVF40RHegeN3Sv6elc4IwbS9JpcsNpiStlFpc6k5pNby2jEdLPIiT0vWEakGEcGACTBEAUK82uLdcVKnPm5IgVTLIQ0cj6vdV6fXbz1svw2N/cx16lDFiyjVsik3+QduPGdBTCTAN0MVAYSgx2+y5O5v8KibSorjUYT+j1VIVR+jlWf7e1KzPcXECSif1KPoNTJ6MRZLahLkSDAupIkjVWXYOQNiQn6jCDswmVBKCV8Gtz9oolZMu1tz6/6ertD3rleZ45flS7OddwOy07L0OXkzSJHRUb1pTIxCHJF2/emMi8h6HkSVDn5k/VVgqGsJp5dOqh+JeqA0vGf3D6vbPBKHWXqkbyq8OOZcasK9VEoCFTiRvcuB0NPocSFgEw7JGL//SZp56kbddsFzIOjOvXsqDZmyBD9iUSQe0xRM9FEq3jARs4JzbHcPfN3UlJAquXwe8FTqJySNqg1Cak37ebLUkFQYgO97mdwqFGkJvMITGKC5xqgOT1sR/jHAABXfmW996vnfxTa8dGKahVtPbKXejtNp2fNc5ZeiNLi7TvRhJoKayj5Gwr7sZncYbOX4KT6uU5WTY4yZdwVkq6uzcN69DxWZyR5paHjIyIzNfQrFELFmmloYgomV7CmjW68TPlhXkolfA6ydilLlvd6Ghh8iBKKWilm25nhgvqCPISm5Lx+pMNrVt7TVoQk91dVO7lgTWlRFgOCCJxxeNOtdWyEqYYg9vjncZPajDBggisGUTc1GhCJPaKoclesYiIYtF03F7xkU9/+dCxk0+GlUWhmbX26911rrTMBCBpgYgQRRF8vw6R7uSGUezFrFLLDVILKG2OQRqMdctnpJaU+gWUBLJNZzCn7nUPl5oam6WLp8CcjVKgmRN7mKjEZCNqZnYtCTcMrgZWdsyjICKeKhbFFiJPu0OfOX74IJRSUKFv2E9QZ5RsOc1IHIBOo28hujC5bTs4WeB0UnbLySQq7t4Hn5W6rLFd0nQyyLJBQna63dyBiKlEAXf3xhLVJ1gbBtiMo2q+VggQCXYkISf0hnOxISiWjJTc+bHfLS14wZNxrUJaKW3UFnXqUsAEYIKS7yIaHFJPtUCtVH6rQ8Bd6JRWr6mDTGzUebXbkXYqn5JCB9WkUXq4aiRlb0o/Iyyp3WxoBSSZxpTP09FlAICdZz/jRSS7lafMqFhv4OJt/7leq5JWyjCm3CVRpTWEkFBKw7JsE4doDZJWa3axWwYwu6hZN5izpGMbDdTw+PpEjozujggDZJvT5xpRe6tJbLEjhB4xTiYeAci8X8pYgxoOi4pjsO9dxcyCJidXBkgqJRMTEDe851dKJ84sPihUJHQc6Ybayn5L1mYxiaCVgmXb5jtL2WRzsyLFvXxialQftmQGO6SE2iSlu/3vmoxKPptstxkgtlcVpQFl2u7QTWWlTLI2oOr0fVMhFRZARLHWiIP6ZTD0yVnzWZmJcsQ7dhSJiPwoNzo5PT2tWCno0OviLppdIS0L87PTYCR1ue26Wqsm+9u+GxuVjma3pUFW43XZuKEdtLO50hjCstPorpU9pi7eFrfNuG+RFt1IaKVBMBGSwFeQZkAF/oa5U0cvXUYmvzcghjEu6YmJCfGqn/uVv5terH6LokAgDlUjQs16PrYLnRg3x8k19Gjn7sx4StxWONeIN8h4KtnHWvIx1OmCUx/eq8cSiHQ4Th+ikdJp3qDu6ppVgx/j1LAzp9WQxCTYlchZ9bltCZ+1ckAIxDsTaZHrL/v1g4cPV0lFQnsV7mhpJwEhLWitkx0iW1eCeilqdH0eJdm4ZoTV5gILsczqkR55+TTQ7JnGzaittKW7hxokrVrd5JS3kxYs29KuJMCrXGN2+QptSON+Jif1xMSEuPGdH3jixPSZ/x15NSIVaU7z1JlAyPN8HD9yCFozhGX3MLIZLqx3fqgtykfrsGbjAXStj+srKd1Y4uWUA2XB7/JZrDU06w5bQ0KaYJQ1VL360pV4Wj3mZe0hBoiHxv7i6NFjLFgL5VUyCRrz7cJYYWhkDer1GuC4aOHUsvQ18xKrlRlYk108rTIJsja1xT3yJL1yHkuVA7WrLerMmTQWnpUx7tSUfoZJyEnLggagw/qVDzBbOEtPq/u8rN3bmQC+aMctz50+fXoujiPiOGIO6sagCQGOQqzZejk2bL0c1WrVMLXZSpW2qo5m8VkXlcU9yEOtm/Q/dQkQe0kA0DvH0s/mcOfiNyN/bgkQW+mehGykxI4wgDjauhHI01l6Wt0TKMnB9de+9u5TXq16rLYwByklq9Az0XRaRagVFKf8TybBw10WKqUuaAm2Fm1ANrwibvJaS+05WgKMfuCAk/6RHlLICWWiY+MVZpgJIglBgpgAUvHYutnjl5ytp9V9gBkRT5j/i8nOP1+eOwMhBeswMGUyrE2BQRxCoI86otaqk6bntJzvR00XuD3p1S9h1RalL8tmtMRY6Ciw74peQqNw4pYzJ6VCQkJBQEIPjxCPrjgw7LAjxSIREecGRx6vVcqIoxhEBOXXmj56HGHdpi0YXnuRyZFkF4Cyrm+bqPfLAmbY2oa3lUbY7cFhv5wIoUeGsJ+a4/45nTa2wjC/aI1LpCRBxJaUIK3Wna3r23uiXDIryxpd+/25xTL7taoAEXMcQwWecQ+DAGMbNmLdJZuAMGxmC3vtsLRMiNXyE06p758+UYgVqKGzDM8I/Sn+DBmqs1nSNHiwbJ2zBNTi3Fm7vn3uztiR7W/40JNBpE7GvkesmSEEdOiDw8AcLKlV5+CAbt5MF0ZlSTvCmZgkBYVE37CmOxnV4zN6SRv3eV7bGcGUUPuc5NgT1hfMGkG9qs+bykp65mhky9pZWPauOPA4jsKGXxH7tdZUL/VLFqF/XVQ7eN3MTEvX7hIBHvVQQdTFJV+OimpRu9zmdHCGlEwMvjABoxcGOG+AAECpWBSsItiDo9+t16oUxzFUFDXqkpRXQct0uX47n5ehl7nP69K6MFDvRaYl4gxG/1wNelMqHQxAFpCGDUkISLHynp3+Mxe3Gzty9et+qnTg4KHFyKuLOI51uhtYK8S1SrPSr5f6oB5xAS8hMe2Xik2VYvuCUhdV03UDGHoDltP8J+3uqqvddeZ2763RWGK6gRseFxr0vGk5PI+ApDTKhuteud8n5w/PHD9MzMxxFCUfLEwsUq801Qn32fG8zKi5322kdbb9dnM397cBQNKyLZICCimT6Xeid7SPLix1EnMR0jQ0NQqJmDWYCIXhsei8AmJixJ08AS3e9PE/+u0DJ04/Xp+bkVEU62zrF6sIcb3cSVmfDRnYNWJehpQtBa4QzXGDWVe8Pd5Ihtv0zLt3c5MbLm9KjiItDpZ+pJEbW7/beL3nERAi4p0TEyCi6rrtr/7IwYMHQlYRAt/nRokoCbBSiGuLJovWL41LfRaf+3g8jP7Zvm67WkgjFd0ymNRl53crpuulejPgcMoUJ2VSxBp+GAZa5mYAoFgs8nkDJFVdpWJR3vzT936vzs5vzR47LJhZR2HQrNtNsodxrdzs1+ursqg350TLiC94CUlKJ0X0UpO8RGC51GdncyasjeIyQS9LAJ4fHnVGNxxcBkF09oCYQLGkJyZY3PFvPvupA8dOfTuuLsooCFUcRQ1QUu8irpWTtjLRO9haigpv956oD0PLXWxGWoe87MCQ+nt/1OOD06xns4iQ46COih89LYSsTiSVPecdECLinZgAEcUDO2776HPP7y8Ta1GvVlkloCR1rSBBiL0qVFBvK2xbZiDGXSSB+3hv7Y+nnhMvY9d3ewIvB8QMSqnxMF3GtDC/gNDNf4tZY2eptPKM4XJV163vfN/TNZn/xMyJo+Q4tq5VKlBRBCkltFJQsYIgAeXXjQeW6fvua/D7els9VGD775aT5MWXJwxdQelFnfS0jZTW/jKiQMwsVPxLb7j9O0a1FPkFAwQAilNTulSEvPNjn/m9QyemvxLXKlJalqpVK4jjGLbjQCuFMO1fj6OMXRFL0xbUaxG63Je0zSiMtIWhAQafHc/VbvR5GURkVsM1h+Rw7NVR87zpsUuvOHa29mNFgBDAu7dPsI4jbLjtp/7184cOn7YIEiDtVatQcQwnlwMRIajXkwZJTuyKnzk2ibv0DnYDhXuPCUzz+CKZy0jiHCpTdKfN6sdGZ5NZYJAy7Xm1yiIEdeN3XiBAADMbt1Qsymtvu+tI3R398JHDB7TrOKyUYq9qBgvYrgtpWfBrNShligKUV4Xy62hkAFt6B7tk6fp5YA1p41aa/2zY3BYWWne3Wd3I0RauLOmtTMqdoiBA4Hlpj8WLAwgAjE9NqVKxKG//0Cf+z/Ri/XN+eU7arqvjOIZfN4XatuPAdhwEnocoDExBcuhBedXMzbTr7z7u8NKGZmXUfNqjQsvgtFpAadInaQOo0hq1atkBkHtRAWm4wtBiw/v+3a89f+TEo1JFUkhLR0EAv1YDiGA5DizbRhxFCHzT4qCjEKqeAaWbnj4bPU7LlIhuzydq5u65D+bch6hUZo6LVpEQ0oYF3jj97K4rTJR+dn2G5wRIGsW/dP36Cq+/7AMHDx1adCxBTMRhEDQMu+U4phpDKQT1epKnihDXKq10C/WwJ0Im9iKrKrKTTpcQmH4BKnNnwqznIOguV1JlaUYdKji5vCpYhOlnfnQLzpY3OVdAsq7wLe/58JML2v743PRJcl1XMzOCeh1xEEAIAcu2IS3DFwX1umlh0LFRXx194WgtcAYbD8p2k/4U25CCPbyes9Zf3RJs1Ivl7aRPOCn4YNawbBuFQgGVU4d/kpnl+NSUflEBSeyJLhUhb/vwp//w0Om5P9dBXVq2rZgZvudBaw0hJaRlmRpgIgSehzg2M3tjr9pfPaVGO43A0yr7boafz0rE26YLLYVdt+DRqDwGQwgB1iwKY+vhzZ2+CcB2mDIg8aICAoCLJdasYxq76/0f2bf/0B6bWIKE1krBr9XAzJBSwrJtkBAQUpo5KZHp6FV+rU9OhVu9qeXQ+ktJDiU97N3m1vdjlKnLm2oFYphBCpakkbXr1bBNud1f++O3AMDU+Di92ICYHpNSUVx77bVzdMmVHzh29FjNtS1iBsdRhNA3MYiQElLKpJ1aIAoCxGEIDgPTj9JtNF9L9eNZLDz1MNSUEIFx1D972NO4c6fkmIo4uPkB5AoFjK1dhzMH995ztmrrvB7ONT5uXOGb3vnPHp4N8Wvzs6fJzTkagHF9g8AcJ2LbZlhLIilRGCIMQ+jQA6swA0rbWYn9umh7Vbl0+z2dStHLBi1HSrrlsRggQbDdnBi9+FLYcXDT/LEDO85GbZ3309LS+OTWfz75X4/OlP+IA09Ky1IA4NfriGNDzaeqK5UU4xYHUH69mVPpVlCwlDdFS9iAdLQT98s6ZkdwUPNf18qZJDDMCouUNDi2Tm25ZIN76Pt/bdTWMqfMSbwAV2n3bgA7xZXv/rO/re367i0bRkeuiBgKzELFcUNChBDG20onmyqj04UUEJbTxeWkNvd3GfFHCqyOmmOclhWzUJLqTbqqSLS04HXQLjp7yilBkGCLWMzMzOY/99Vvf+Haa5c3rukFOU8wpepfs2WLpzdd84FDx04cKLi2BJHSWsOrVhuDJS3bTvJJotFmHfueGbfXxXj2Ld3pBoQKkwHKur+taZeyrFRwhq6RsrNYLxmt0Zw3zWCwEE4OIwPuTft2fe+65aqtF+yAR5qc1KVSUd7w5ncf8tdc/MFDBw+Uc7YlQaSVUvDrdTPDUErYydz4RoIrDKF8rzUdbBBJQOmT1Uoj7zhM5jvqpfMi3Xirjhri1MujzkA1exxHAyMisi11yfox116YuS0JEunHBkjDyJeK8oa3f/CBIzUeP7j/uXLedQQJqcOUXmFuBI6pPVFKQcWRmYLa7t62DD1rUzFIisDT8X8yCSZtd3nBY3vXcL/ek7RqJem6SrOmWQMvLAdSClhB5U5mpuVMmXvBj0AdH59SXCrKN37kk9887jvFfXt3ly3SwnJcHfi+UV8ApGUZdziREqUUdByaMVAi43VlWxSyKkbFBgyQqTJJpwk1+ktE/2K9drXVXhTetaBbNicDJVUtlLHuUkpSDEgVvrICrF3OlLkX5UxaSkC5+6OT35pVuXc98dij5bC6KHKFgoqiCF7FcFqW40BKaYy9MhPcdFBv9humBlmp1khZxSbilkntVXvDJvUp0uYukXdj0A4vHfMk2cl0+lBLfEkkIB1t63DjyQf/6rWJ2hI/dkBSUErForzzI5+8HxuufteTjz965ugzT0ohpWIQV8vlljwKMycFHRoqO/I1tSVpCWvar5IWu3GPYQKZ3byka9yQEtWJXLeBnCngQibTUDILbFs8YAuoM8feDhCwu3/PIeFFvkrFohyfmlKHH/nbHXu+9vnPDQh96+ZrdvD6jZtZqVjkCwVYto3Q9xseGIhgF4Zb07OpUU3d0+XwVnHQHGbW7zSGli0rls7RJwQlqwgcemgc80EEpZQOF+fEviOnDtzwgY9fT0TVfgfAvOjHaI9PTSmemBBbX/WG3W/61J/eJddd+qk9j/0QB55+TIBMGjjwfXNGCTW9JhX6rTs8lRBpL297tbTEcf8cR4tjp1v5rl5gExot1ZkDhkFEgqWjHe1dtu/Br961lNr6sZxrTpOTOjkF2vuJX/rMb7zkjne+5cix4/v2PPygAEGFngevWm0O1iSCaafLFOClYJwNFyVk57ytbmqsAyjV319ujDEUybwXzjD2BDvn8nDepcqhve+AkNg5Ps4XFCANUJip9K5YXvXW933jnt/5yt2+yD2955HvSBDpOAwNKKI5zFIHfnPlSCzNtfcsjOhhM/p5Xlr1Qbz5OEm7MZacEkBISHIHBuHNT9/BKl47Cehe3taPDZA0oh+fgnpgYsIiokN3/PvP3VMJ1NNPPvSAYKJGfj7lvHQUJqNnKTPJdBmMb3bxUymhZby2fUxIrxgoW6qSzHzhTExCRMIZHNF5jjft+UbpDf3U1o8VkPR6/eRknIJy4/iHf65cq3vP/OhhkrbNoechDsMk8MrYko55KEtE4Rmao2GkGX2K4tA935+NT7h7noSSbGba2CSEgJPL8fp1Y6iePvRag8cULlhAUlC4VJQXXf+axy575R0fn585TUee26ttNwevXm8MsdRRmMy94ia3tRySsUVKrNapq72ez10qYbqOImx3hUWLqRKGnKTh0bXQXvWGNEfC3CmXFwwgAIBiSU8AYkfxX342f9Hm7x599ilZKS9oQYTA9xuDN3U6oDM5sWfJocvdVJu0euY3OqvjO4cqN2YbdwG9fQaYsfkkyM7xiCtfue9733iNUVslcUEDkulF0Tf+k3d/VMtc5cDuXSAhOQoCaK0aYz0a8YSK+ievuiWbOPG4sqD067ztcACWqlShzBhDc1mWDZJSXzQ6bM3u/sH7AMHdgsQLS0LQrGIZvf51j2245vrPV2ZPi9PHjmhpWYh8vzGqT2enE6moJR+xpBubLmrjYMsuVn3J+mBu5dQ6Inpqqd2SlgUGhJ0f5AKFP73vsUe30+RkByV/wQECALu3b2cG002/+In/SIWxw0ef35M0CIWmwVSQAYQzHJeKAI67z/Xt5xZLO3P24jL5i66Tjnrpv2bYZDsOaRJ6y4b1g5WnH/hlkOD2U90uSEAmJyd1MpTz5CXbX/F7se/RsYPPs5SWycuTAMdxc4xtIxkVt855X5ZIJjR9y9xh9G4U6kjldgn3qZOHMQdd56CVEjJXYDtYfPfBvU+8tP1UtwsSEGPfzVDOl/3ML3+eC2NPnjq4T4ZRqFV6JFESvbfyUkmGUOvls3TpmjVaGXSncedeqozRc/Jcu5Ayw7JtOLkcaQjeODZcmPne//sPSYDIFzwgmaGcixuvu3nS8wOcOLwfAGDass0JnOaoO2o5r9cUMZzlB6bqK+XGeraxLdNGAR0j1ZkZ7sAAtFLCGVyjC6r+k6effOgOIuJSqSQvaEAAoFg0UnL9u+79em50w8OzRw8JpZXpa0z6MlqOyONme0Dvs9qXuLJHZbSrrq4GO5ur5zaMOYOrGZpp2Q5s1wUDvOnijXT8sQd/lZlpd+JxXdCAZKQk3HrDLb8bBCGmjx8jQy0Zr4rjKBlojDZQtKk06WVP+k2lE7Izv9JVbWXGPbSXBqHdJDWPhHLzeag4lsLJcy6u3/XEN778xsnJSV0qlaTEBX6VSrsBQLzzQ7/y3P7v339bMHfqsvWbtyghLSGTk6pJyOZc3pY632R/Lrd0qB2kdPR4N/qd0Fmhz5mpeUnxdXPAf7PNUlgScRRBaebBvC3mTh2/7nNffeCLO3ZcG4kLHRAjJTuIiKKrbn3Lp6t1Pz5z+hSlx9hwatzbPaQGS7tE4LjU4TBZu9KTCeCehwNQ13o8gpPLQ6tYWPkhPebS9Qe/+/V3EYEveEAAYHx8XE1MTIir3vyev3HWbvja/MkjIo5jrbVqzGDnKOxc2MZ57FHveq6ljH8aQLaD0uGBcWekDupwl9NHbMdJCgUZo2tGeW7vY7/EzPl/EIAAwM6dgI5DXPvGd/ynM/OLwcLMaaFixWkSS/cy4ufieVE7KFaPfEkbOo2hzV1OeyMznEZKCdt1oeJQiFwBQ1Ld8PRf/en7/8EAQjSpJwCx6ZZ7HrGH1329PHuKwKx1ehxqFLYewd1eqZ5OpTuboJF7sMTtTaoNO5NJVCVDzThL5XNz5jEDcHJ503epGaOjY6gd2vOv/j8Cyol//zwyTAAAAABJRU5ErkJggg==" alt="" draggable="false">';
const BARS=[{sel:'.rvtk',learned:false,bag:[],last:''},{sel:'.mktk:not(.rvtk)',learned:false,bag:[],last:''}];
let handBusy=false,turn=0,played=0,hT=0;
const reduce=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}};
function barReady(B){
 const b=document.querySelector(B.sel);
 if(!b||!b.offsetParent||document.hidden||!document.querySelector('.hero-home'))return null;
 if(document.querySelector('.rvov,.mkov,.iqb-ov,.iqx-ov,.iqc-fl,.iqc-ov,.iqt-hov,.mdrawer:not([hidden]),.wpv,.vcov'))return null;
 const r=b.getBoundingClientRect();
 return(r.top>=0&&r.bottom<=innerHeight)?b:null;}
/* right / left / middle, shuffled, never the same place twice in a row */
function pickSlot(B){
 if(!B.bag.length){B.bag=['r','l','m','r','l'];for(let i=B.bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[B.bag[i],B.bag[j]]=[B.bag[j],B.bag[i]];}}
 let i=B.bag.findIndex(s=>s!==B.last);if(i<0)i=0;const s=B.bag.splice(i,1)[0];B.last=s;return s;}
function playHand(B,b){
 handBusy=true;
 const r=b.getBoundingClientRect(),slot=pickSlot(B);
 const fx=slot==='r'?r.width-34:slot==='l'?34:r.width/2+(Math.random()*40-20);
 const fy=r.height/2;
 const rip=h('i',{class:'iqh-rip'});rip.style.left=fx+'px';rip.style.top=fy+'px';
 const hand=h('span',{class:'iqh'+(B.sel!=='.rvtk'?' mk':''),'aria-hidden':'true',html:HAND});
 hand.style.left=(r.left+scrollX+fx-1)+'px';hand.style.top=(r.top+scrollY+fy-1)+'px';
 hand.style.setProperty('--hdx',(slot==='l'?-10:10)+'px');
 b.append(rip);document.body.append(hand);void hand.offsetWidth;
 rip.classList.add('go');hand.classList.add('go');played++;
 /* the hand belongs to the home screen: if the bar leaves the page or moves, the hand goes with it */
 const y0=r.top+scrollY,guard=setInterval(()=>{if(!b.isConnected||!document.querySelector('.hero-home')||Math.abs(b.getBoundingClientRect().top+scrollY-y0)>3){clearInterval(guard);rip.remove();hand.remove();}},60);
 setTimeout(()=>{clearInterval(guard);rip.remove();hand.remove();handBusy=false;schedule(played<8?1800:7500);},2900);}
function schedule(ms){clearTimeout(hT);if(BARS.every(B=>B.learned))return;hT=setTimeout(tickHand,ms);}
function tickHand(){
 if(handBusy)return;
 for(let k=0;k<BARS.length;k++){
  const B=BARS[(turn+k)%BARS.length];
  if(B.learned)continue;
  const b=barReady(B);
  if(b){turn=(turn+k+1)%BARS.length;playHand(B,b);return;}}
 schedule(2500);}
function handsBoot(){
 if(reduce())return;
 /* a bar that has been tapped is understood: its hand stops for this visit */
 document.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('.mktk'):null;if(!t)return;BARS.forEach(B=>{if(t.matches(B.sel))B.learned=true;});},true);
 schedule(2200);}

/* ---------- 4 · favorites sheet ---------- */
const BK={'word-smart-1':{fi:0,name:'Word Smart 1',ref:'ws1'},'word-smart-2':{fi:1,name:'Word Smart 2',ref:'ws2'},'barrons-1100':{fi:2,name:"Barron's 1100",ref:'barrons1100'},'gre-333':{fi:3,name:"Barron's 333",ref:'gre333'},'iba-q-bank':{fi:4,name:'IBA Words!',ref:'ibaqbank'},'magoosh-1000':{fi:5,name:"Magoosh's 1000",ref:'magoosh1000'}};
const FI={
 v:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15m0 0-6-6m6 6 6-6"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 pdf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 17h4"/></svg>',
 copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
 list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
 star:'<svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>'};
let FS=null;
function openFavs(){
 const Q=window.IQB;if(!Q||FS)return;
 let view='main',filt='all';
 const ov=h('div',{class:'iqb-ov iqx-ov',role:'dialog','aria-modal':'true','aria-label':'Favorites'});
 const card=h('div',{class:'iqb-card iqx-card'});FS=ov;
 const close=()=>{FS=null;ov.remove();document.removeEventListener('keydown',onk,true);};
 const onk=e=>{if(e.key==='Escape'){e.stopPropagation();if(view==='full'){view='main';paint();}else close();}};
 const toast=m=>{const t=h('div',{class:'iqb-toast',role:'status'},m);document.body.append(t);setTimeout(()=>t.remove(),2200);};
 const jump=o=>{
  const A=APP(),b=BK[o.b];
  if(!A||!A.openFav||!b){toast('Could not open this word');return;}
  close();
  setTimeout(()=>{let ok=false;try{ok=A.openFav(b.fi,o.i);}catch(e){}if(!ok)toast('Could not open this word');},30);};
 const row=o=>{
  const r=h('div',{class:'iqb-row',role:'button',tabindex:'0','aria-label':'Open '+o.d.w},
   h('div',{class:'iqb-w'},h('b',null,o.d.w),o.d.p?h('i',null,'/ '+o.d.p+' /'):null,h('span',null,o.d.d),h('span',{class:'bn'},o.d.b)),
   h('div',{class:'iqb-ac'},
    h('button',{type:'button',class:'iqb-mini','aria-label':'Make V-Card of '+o.d.w,title:'V-Card',onclick:e=>{e.stopPropagation();const w=o.d.full||{w:o.d.w,p:o.d.p,t:'',d:o.d.d,b:o.d.b,x:[]};if(window.VCard)VCard.open(w,{folder:BK[o.b].name,ref:BK[o.b].ref});},html:FI.v}),
    h('button',{type:'button',class:'iqb-mini on','aria-label':'Remove '+o.d.w,title:'Remove',onclick:e=>{e.stopPropagation();Q.toggle(o.b,o.i);paint();},html:FI.star})));
  r.addEventListener('click',e=>{if(e.target.closest('.iqb-ac'))return;jump(o);});
  r.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.target.closest('.iqb-ac')){e.preventDefault();jump(o);}});
  return r;};
 function paint(){
  const all=Q.list(),books=[...new Set(all.map(o=>o.b))];
  if(filt!=='all'&&!books.includes(filt))filt='all';
  const full=view==='full',shown=all.filter(o=>filt==='all'||o.b===filt),lst=full?shown:all.slice(0,3);
  card.className='iqb-card iqx-card'+(full?' full':'');
  const first=all[0];
  card.style.setProperty('--h',first&&first.d.full&&first.d.full.i!=null?mkHue(first.d.full.i|0):230);
  const gl=[gs('ar',AR)];
  if(first){gl.push(gs('',(first.d.w||'')[0]||''));const bl=bglOn()?bnFirst(first.d.b):'';if(bl)gl.push(gs('bn',bl));}
  const items=[
   h('div',{class:'iqb-h'},
    h('div',{class:'iqb-hl'},full?h('button',{class:'iqb-bk',type:'button','aria-label':'Back',onclick:()=>{view='main';paint();},html:FI.back}):null,
     h('div',null,h('b',null,full?'Full list':'Favorites'),h('small',null,(full&&filt!=='all'?shown.length+' of '+all.length:all.length)+(all.length===1?' word':' words')+(full?'':' saved')))),
    h('button',{class:'iqb-x',type:'button','aria-label':'Close',onclick:close,html:FI.x})),
   full&&books.length>1?h('div',{class:'iqb-tabs'},[['all','All']].concat(books.map(b=>[b,BK[b].name])).map(([v,l])=>h('button',{type:'button',class:filt===v?'on':'','aria-pressed':String(filt===v),onclick:()=>{filt=v;paint();}},l))):null,
   all.length?h('div',{class:'iqb-list'},lst.map(row)):h('p',{class:'iqb-empty'},'Nothing saved yet. Tap the star beside any word to keep it here.'),
   !full&&all.length>3?h('p',{class:'iqb-more'},'+ '+(all.length-3)+' more in the full list'):null,
   all.length?h('div',{class:'iqb-foot'},
    window.IQWS?h('button',{type:'button',class:'iqb-btn iqx-s iqx-white',onclick:()=>{const items=all.filter(o=>BK[o.b].fi!==2&&(!full||filt==='all'||o.b===filt)).map(o=>[BK[o.b].fi,o.i]);if(!items.length){toast('Worksheets need Word Smart or GRE words.');return;}close();IQWS.open({k:'list',title:'Favorites',book:'Favorites',ref:'favorites',items});}},h('span',{html:FI.pdf,style:'display:inline-flex'}),'Worksheet'):null,
    full?h('button',{type:'button',class:'iqb-btn iqx-s iqx-green',onclick:async()=>{const txt=shown.map(o=>o.d.w+' — '+o.d.d+(o.d.b?' — '+o.d.b:'')).join('\n');try{await navigator.clipboard.writeText(txt);toast('Copied '+shown.length+' words');}catch(e){toast('Could not copy');}}},h('span',{html:FI.copy,style:'display:inline-flex'}),'Copy list')
         :h('button',{type:'button',class:'iqb-btn iqx-s iqx-green',onclick:()=>{view='full';paint();}},h('span',{html:FI.list,style:'display:inline-flex'}),'Full list')):null].filter(Boolean);
  card.replaceChildren(...items);
  addGhosts(card,gl);}
 paint();
 ov.append(h('div',{class:'iqb-scrim',onclick:close}),card);document.body.append(ov);document.addEventListener('keydown',onk,true);}
/* the star in the top bar: our sheet replaces the old one */
document.addEventListener('click',e=>{
 const t=e.target&&e.target.closest?e.target.closest('.iqb-top'):null;
 if(!t||!window.IQB)return;
 e.stopPropagation();e.preventDefault();openFavs();},true);

/* ---------- 5 · study timer: switch in the side menu, jump back to the lesson ---------- */
const ON_KEY='iqt.bar';
const timerOn=()=>lsGet(ON_KEY,1)!==0&&lsGet(ON_KEY,1)!==false;
function applyTimerPref(){document.documentElement.classList.toggle('iqx-notimer',!timerOn());}
applyTimerPref();
const TIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.6 1.6M9.5 2.8h5"/></svg>';
function dressMenu(){
 const body=document.querySelector('.mdrawer .mpanel .mbody');
 if(!body||body.querySelector('.iqx-trow'))return;
 const rows=[...body.querySelectorAll('.mrow')];
 const anchor=rows.find(r=>/Show pronunciation/.test(r.textContent))||rows[rows.length-1];
 if(!anchor||!anchor.parentNode)return;
 const b=h('button',{class:'mrow iqx-trow',role:'switch','aria-checked':String(timerOn()),type:'button',onclick:()=>{
   const v=!timerOn();lsSet(ON_KEY,v?1:0);b.setAttribute('aria-checked',String(v));applyTimerPref();
   if(!v){const g=document.querySelector('.iqt.run .iqt-go');if(g)g.click();}
   try{window.IQT&&IQT.show&&IQT.show();}catch(e){}}},
  h('span',{class:'mic','aria-hidden':'true',html:TIC}),h('span',{class:'mt'},h('b',null,'Study timer bar'),h('small',null,'Pomodoro bar at the top while you learn')),h('span',{class:'msw'}));
 anchor.after(b);}

/* where did this study round begin? */
const OK='iqt.origin',KEEP=['screen','folder','set','study','flash','prac','quiz','bw','bd','bst','bsc','bsaved','bq','bsel','bopts','bwLk','qfilter','bpick','bscore'];
let ORG=null,manual=0,lastRun=false;
try{const sv=lsGet(OK,null);if(sv&&sv.snap)ORG={live:null,snap:sv.snap};}catch(e){}
function takeSnap(){
 const A=APP();if(!A||!A.S)return null;const S=A.S,o={};
 KEEP.forEach(k=>{if(S[k]!==undefined)o[k]=S[k];});
 if(!o.screen||o.screen==='home')return null;
 let snap=null;try{const j=JSON.stringify(o);if(j.length<250000)snap=JSON.parse(j);}catch(e){}
 return{live:o,snap};}
function sameSpot(o){
 const A=APP();if(!A||!A.S||!o)return true;const S=A.S,x=o;
 return ['screen','folder','set','bw','bd'].every(k=>(S[k]==null?null:S[k])===(x[k]==null?null:x[k]));}
function goBack(){
 const A=APP();if(!A||!A.restore||!ORG)return;
 const o=ORG.live||ORG.snap;if(!o)return;
 try{A.restore(Object.assign({},o));}catch(e){}
 setTimeout(retPaint,120);}
function retPaint(){
 const band=document.querySelector('.iqt');if(!band)return;
 let btn=band.querySelector('.iqt-ret');
 if(!btn){btn=h('button',{class:'iqt-ret',type:'button','aria-label':'Back to the lesson where this study round started',title:'Back to your lesson',onclick:goBack,html:'<svg viewBox="0 0 28 10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M27 5H1.8M6 1 1.5 5 6 9"/></svg>'});band.append(btn);}
 const T=window.IQT&&IQT.state,tot=T?({focus:T.cfg.f,short:T.cfg.s,long:T.cfg.l}[T.phase]||T.cfg.f)*60000:0;
 const active=!!T&&(T.running||(T.left>0&&T.left<tot));
 const want=!!ORG&&active&&!sameSpot(ORG.live||ORG.snap);
 band.classList.toggle('has-ret',want);}
function timerWire(){
 const band=document.querySelector('.iqt');if(!band)return;
 if(!band.dataset.iqxw){
  band.dataset.iqxw='1';
  band.addEventListener('click',e=>{if(e.target.closest('.iqt-go,.iqt-time'))manual=Date.now();},true);
  new MutationObserver(()=>{
   const run=band.classList.contains('run');
   if(run&&!lastRun){
    const T=window.IQT&&IQT.state,fresh=Date.now()-manual<900&&T&&T.phase==='focus'&&T.left>=T.cfg.f*60000-1500;
    if(!ORG||fresh){const s=takeSnap();if(s){ORG=s;lsSet(OK,{snap:s.snap});}}
   }
   lastRun=run;retPaint();
  }).observe(band,{attributes:true,attributeFilter:['class','data-phase']});}
 retPaint();}
setInterval(()=>{if(document.hidden)return;try{retPaint();}catch(e){}},1500);

function boot(){
 mo.observe(document.body,{childList:true,subtree:true});
 scan();handsBoot();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
