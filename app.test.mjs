import {JSDOM} from 'jsdom';import fs from 'node:fs';import assert from 'node:assert/strict';import {webcrypto} from 'node:crypto';
const html=fs.readFileSync(new URL('../app/index.html',import.meta.url),'utf8'),errors=[];
function open(saved){const {window:w}=new JSDOM(html,{url:'http://localhost',runScripts:'dangerously',beforeParse(w){w.HTMLDialogElement.prototype.showModal=()=>{};Object.defineProperty(w,'crypto',{value:webcrypto});w.TextEncoder=TextEncoder;w.Uint8Array=Uint8Array;w.setInterval=()=>0;w.addEventListener('error',e=>errors.push(e.message));if(saved)w.localStorage.setItem('agendaflow',saved)}});return w}
const w=open(),run=c=>w.eval(c);
const submit=(values={})=>{const d=w.document.querySelector('dialog');for(const[k,v]of Object.entries(values))d.querySelector(`[name=${k}]`).value=v;d.returnValue='ok';d.onclose()};
run("edit('tasks',null,{col:'c0'})");submit({t:'<img src=x>'});assert.equal(run('db.tasks.length'),1);
run("view='Tarefas';render()");assert.equal(w.document.querySelector('main img'),null,'escape');
run("move(db.tasks[0].id,'c3')");assert.ok(run('db.tasks[0].doneAt'));
run('editBoard()');submit({n:'Estudos'});assert.equal(run('db.cols.length'),8);
run('delBoard()');submit();assert.equal(run('db.boards.length'),1);assert.equal(run('db.tasks.length'),1);
run("edit('events')");submit({t:'Aula',date:'2026-01-05',start:'10:00',rep:'Semanal'});
assert.ok(run("occurs(db.events[0],'2026-01-12')"));assert.ok(!run("occurs(db.events[0],'2026-01-13')"));
for(const m of ['Dia','Semana','Mês']){run(`view='Minha Agenda';mode='${m}';go(1)`);assert.ok(w.document.querySelector('.day'))}
run("edit('goals')");submit({t:'Ler',cur:'2',max:'5'});assert.equal(run('pct(db.goals[0])'),40);
for(const v of ['Dashboard','Relatórios','Configurações'])run(`view='${v}';render()`);
run("edit('events')");const n=new Date(Date.now()+3e5);submit({t:'Já',date:run('plus(0)'),start:'23:59',rem:'1440'});run('tick()');assert.match(run('err'),/Lembrete/);
run('setPin()');submit({p:'1234'});await new Promise(r=>setTimeout(r,50));
const x=open(w.localStorage.getItem('agendaflow'));assert.equal(x.eval('locked'),true);assert.equal(x.eval('db.tasks.length'),1,'persistência');
await x.eval("unlock('0')");assert.equal(x.eval('locked'),true);await x.eval("unlock('1234')");assert.equal(x.eval('locked'),false);
const old=open(JSON.stringify({theme:'light',done:'c1',cols:[{id:'c0',n:'a'},{id:'c1',n:'b'}],tasks:[],events:[],goals:[]}));assert.equal(old.eval('db.cols[1].done'),true,'migração');
run("db.df='iso';db.h12='1';db.name='<b>Ana';db.theme='system';view='Dashboard';render()");assert.equal(run("br('2026-03-09')"),'2026-03-09');assert.equal(run("hm('15:30')"),'3:30 PM');assert.equal(w.document.querySelector('main h1 b'),null);
run("db.tasks[0].t='=1+1'");assert.match(run("toCsv('tasks')"),/"'=1\+1"/);
run('defaults()');submit();assert.equal(run('db.df'),undefined);assert.equal(run('db.tasks.length'),1);
run("view='Configurações';render()");assert.ok(w.document.querySelector('select'));
assert.deepEqual(errors,[]);console.log('TODOS OS TESTES PASSARAM');
