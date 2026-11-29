// Run: node tests/simulation-smoke.cjs (no packages needed).
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict'), path=require('node:path');
const root=path.resolve(__dirname,'..');const html=fs.readFileSync(path.join(root,'experiments/data-center/student.html'),'utf8');
const inputs={cpu:'4',ram:'16',disk:'SSD',role:'both',data:'600',rf:'2',strategy:'balanced',demand:'1000',work:'oltp',team:'S01',prediction:'',reflection:'',target:'1'};
const dom=new Map();function el(id){if(!dom.has(id))dom.set(id,{value:inputs[id]||'',checked:id==='lb',innerHTML:'',textContent:'',addEventListener(){},querySelectorAll(){return[]}});return dom.get(id)}
const ctx=vm.createContext({document:{getElementById:el,querySelectorAll:()=>[]},console,setTimeout,clearTimeout});
const classic=html.match(/<script>([\s\S]*?)<\/script>/)[1];vm.runInContext(classic,ctx);
function run(s){return vm.runInContext(s,ctx)}
assert.equal(run('stats().cap'),600);assert.equal(run('stats().available'),6);
run("$('cpu').value='8';$('ram').value='32';upgrade()");assert.equal(run('checks().every(x=>x[1])'),true);
run("loadMission(2); $('cpu').value='8';$('ram').value='32';buy();deploy();$('target').value='1';fail('node')");assert.equal(run('stats().ready'),true);run('recover();repair()');assert.equal(run('blocks.every(b=>copies(b).length>=2)'),true);
run('loadMission(3);backup();erase()');assert.equal(run('stats().ready'),false);run('restore()');assert.equal(run('stats().ready'),true);assert.equal(run('restored'),true);
// Exercise the exact classroom event handler using the existing model.
const src=fs.readFileSync(path.join(root,'experiments/data-center/student-live.js'),'utf8');const handler=src.slice(src.indexOf('function applyEvent('),src.indexOf('function showPoll('));vm.runInContext('const by=$;'+handler,ctx);
run("loadMission(0);applyEvent({type:'demand',seq:1})");assert.equal(run('missions[0].demand'),1800);assert.equal(run("+$('demand').value"),1800);
run("applyEvent({type:'budget',seq:2})");assert.equal(run('missions[0].budget'),1440);
run("applyEvent({type:'data',seq:3})");assert.equal(run('missions[0].data'),900);assert.equal(run("+$('data').value"),900);
run("applyEvent({type:'node',seq:4})");assert.equal(run('nodes[0].online'),false);
console.log('PASS: hardware, replication, erase/restore, workload/data/budget/failure events.');
