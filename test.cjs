const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const test = require('node:test');
const html=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
const script=html.match(/<script>([\s\S]+)<\/script>/)[1];
function setup(){
 const fields={q:{value:''},mode:{value:''},jobs:{innerHTML:''}};
 const memory=new Map();
 const localStorage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)};
 const ctx=vm.createContext({document:{getElementById:id=>fields[id]},localStorage});
 vm.runInContext(script,ctx);
 return {fields,ctx,localStorage,render:()=>vm.runInContext('render()',ctx)};
}
test('all four synthetic listings render',()=>{const {fields}=setup();assert.equal((fields.jobs.innerHTML.match(/<article>/g)||[]).length,4)});
test('case insensitive search and no match',()=>{const s=setup();s.fields.q.value='PL/SQL';s.render();assert.equal((s.fields.jobs.innerHTML.match(/<article>/g)||[]).length,1);s.fields.q.value='no-match';s.render();assert.equal(s.fields.jobs.innerHTML,'')});
test('remote filter and persistence',()=>{const s=setup();s.fields.mode.value='Remote';s.localStorage.setItem('portfolio-demo-job-status-0','Interview');s.render();assert.equal((s.fields.jobs.innerHTML.match(/<article>/g)||[]).length,2);assert.match(s.fields.jobs.innerHTML,/selected>Interview/)});
test('no real career data or outbound links',()=>{const s=setup();assert.equal((s.fields.jobs.innerHTML.match(/href="https:\/\/example\.com\/jobs\//g)||[]).length,4);assert.doesNotMatch(s.fields.jobs.innerHTML,/linkedin\.com|glassdoor|indeed\.com/)});

