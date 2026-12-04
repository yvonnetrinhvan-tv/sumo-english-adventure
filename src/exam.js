// Luyện thi Cambridge (Starters, sau này Movers/Flyers): dữ liệu ở data/yle.json.
// Mục từ dùng chung ID với 1.000 từ cốt lõi nên mức thành thạo không bị tách đôi.
import * as E from './engine.js';
export const LEVELS=[['starters','Starters (Pre A1)']];
export function resolve(yle,core,level='starters'){const L=yle?.[level];if(!L)return null;const byId=new Map();for(const l of core)for(const it of l.items)byId.set(it.id,it);for(const it of L.items)byId.set(it.id,it);const sets=L.sets.map(s=>({...s,items:s.ids.map(id=>{const it=byId.get(id);if(!it)throw Error('Thiếu từ '+id+' trong bộ '+s.id);return it;})}));return{sets,grammar:L.grammar,words:E.uniq(sets.flatMap(s=>s.items))};}
export function wordQuestions(items,rng=Math.random){const list=E.shuffle(items,rng),plan=['std','cloze','std','letters','std','spell'];return list.map((e,i)=>{const kind=plan[i%plan.length];let q=null;if(kind==='cloze')q=E.clozeQuestion(e);else if(kind==='letters')q=E.lettersQuestion(e,rng);else if(kind==='spell')q={entry:e,mode:'spell',answer:e.english,options:[]};return q||E.question(e,list,i);});}
export function pickWords(state,items,n=20,rng=Math.random){const score=e=>{const m=state.mastery[e.id];return m?(m.wrong+1)/(m.correct+1)+(m.nextReview<Date.now()?2:0):1.5;};return items.map(e=>({e,v:score(e)+rng()*3})).sort((a,b)=>b.v-a.v).slice(0,n).map(x=>x.e);}
export const sameAnswer=(a,b)=>{const n=v=>String(v).trim().toLowerCase().replace(/[?!.,'’]/g,'').replace(/\s+/g,' ');return n(a)===n(b);};
export function setStats(state,set){const seen=set.items.filter(e=>state.mastery[e.id]?.attempts).length;return{seen,total:set.items.length,best:state.exam.sets[set.id]??null};}
export function record(state,key,score,total){const bucket=key.startsWith('GS-')?'grammar':'sets';const cur=state.exam[bucket][key];if(cur===undefined||score>cur.score)state.exam[bucket][key]={score,total,at:Date.now()};}
export function validateExam(x){if(!x||typeof x!=='object'||Array.isArray(x))throw Error('Dữ liệu luyện thi không hợp lệ.');for(const k of['sets','grammar']){if(x[k]===undefined)x[k]={};if(typeof x[k]!=='object'||Array.isArray(x[k]))throw Error('Dữ liệu luyện thi không hợp lệ.');}return x;}
