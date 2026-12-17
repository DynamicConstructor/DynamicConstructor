const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const html=fs.readFileSync(__dirname+"/breakout.html","utf8");
const scripts=[...html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
assert.equal(scripts.length,3);
assert.ok(html.includes("<title>EscapeMetric | Engineering Escape Rooms</title>"));
assert.ok(html.includes("ESCAPEMETRIC / TECHNICAL ESCAPE ROOMS"));
const rooms=JSON.parse(scripts[0]),v=vm.createContext({});vm.runInContext(scripts[1],v);
const E=vm.runInContext("BreakoutEngine",v),J=vm.runInContext("Judge",v);
assert.equal(rooms.length,5);assert.equal(rooms.flatMap(r=>r.stages).length,20);
let cases=0,tests=0,constantRejected=0;
for(let i=0;i<5;i++)for(let l=0;l<4;l++){
 const st=rooms[i].stages[l];assert.equal(st.puzzles.length,3);assert.equal(st.puzzles.filter(q=>q.kind==="code").length,1);assert.ok(st.puzzles.every(q=>!q.options));
 const c=st.puzzles[1],grade=J.grade(c,c.answer);
 assert.equal(grade.passed,grade.total,rooms[i].name+" level "+l+" "+JSON.stringify(grade));tests+=grade.total;
 assert.ok(grade.total>=4);
 const sample=J.grade(c,JSON.stringify(c.tests[0].expected));assert.ok(sample.passed<sample.total,"Public sample constant must fail unseen cases");constantRejected++;
 for(const mode of E.modes){
  let s=E.create(i,l,mode,1000,()=>0.4);
  assert.equal(E.answer(s,st.puzzles[0],st.puzzles[0].answer,1000),"locked");
  assert.equal(E.exit(s,"444",1000),"locked");assert.ok(E.inspect(s,1000));
  assert.equal(E.hint(s,1000),mode!=="assessment");assert.equal(E.hint(s,1000),false);
  for(let j=0;j<3;j++){
   const q=st.puzzles[j];assert.equal(E.answer(s,q,q.kind==="code"?"nonexistent()":"invalid answer",1000),"wrong");
   assert.equal(E.answer(s,q,q.answer,1000),"correct");assert.equal(s.solved,j+1);
  }
  assert.equal(E.exit(s,"111",1000),"wrong");assert.equal(E.exit(s,"444",1000),"escaped");assert.equal(E.score(s),400-40-(mode==="assessment"?0:20));assert.match(E.report(s,rooms[i],1000).codingStatus,/not assessed/);assert.equal(E.report(s,rooms[i],1000).brand,"EscapeMetric");assert.equal(E.report(s,rooms[i],1000).schema,"breakout-v2");cases++;
  let expired=E.create(i,l,mode,1000);assert.equal(E.tick(expired,1000+1600000),mode==="demo"?"active":"expired");
 }
}
console.log(tests+" programming test fixtures passed across 20 reference solutions; "+constantRejected+" hard-coded public examples rejected.");
console.log(cases+" mission/mode engine paths passed.");
const security=rooms[0].stages[0].puzzles[1];
for(const source of ["fetch('https://example.com')","globalThis","window.location","rows.constructor","rows['__proto__']","Function('return 1')","while(true){}","rows.map(r => r.constructor)", "rows.map(r => r.__proto__)","document.cookie","import('x')"])assert.ok(J.grade(security,source).passed<security.tests.length,source);
for(const source of ["fetch('https://example.com')","globalThis","window.location","rows.constructor","rows['__proto__']","Function('return 1')","while(true){}","rows.map(r => r.constructor)", "rows.map(r => r.__proto__)","document.cookie","import('x')"])assert.throws(()=>J.execute(J.parse(source),["rows","ip"],[[{ip:"A",user:"x",ok:false}],"A"]),undefined,source);
console.log("11 unauthorized execution/property attempts rejected by restricted interpreter.");
class Element {
 constructor(tag){this.tagName=tag;this.children=[];this.attributes={};this.listeners={};this.style={setProperty:()=>{}};this.textContent="";this.disabled=false;}
 append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c} setAttribute(k,v){this.attributes[k]=v} addEventListener(k,v){this.listeners[k]=v}
 querySelectorAll(tag){return this.children.flatMap(c=>[...(c.tagName===tag?[c]:[]),...c.querySelectorAll(tag)])} focus(){} scrollIntoView(){} click(){if(!this.disabled)this.listeners.click?.({preventDefault(){}})}
 get lastChild(){return this.children.at(-1)}
}
const root=new Element("html"), app=new Element("main"),home=new Element("button"), data=new Element("script");data.textContent=scripts[0];
const all=(n)=>[n,...n.children.flatMap(all)];const find=(text)=>all(app).find(x=>x.tagName==="button"&&x.textContent===text);
const context={document:{documentElement:root,createElement:t=>new Element(t),getElementById:id=>({app,home,"room-data":data}[id]||all(app).find(x=>x.id===id))},localStorage:{getItem:()=>null,setItem:()=>{}},Date,Math,JSON,confirm:()=>true,setInterval:()=>1,clearInterval:()=>{},setTimeout:()=>{},console,Blob,URL};
vm.createContext(context);vm.runInContext(scripts[1],context);vm.runInContext(scripts[2],context);
function click(text){const n=find(text);assert.ok(n,"missing button "+text);n.click()}
for(let i=0;i<5;i++)for(let l=0;l<4;l++){
 if(i||l){vm.runInContext("lobby()",context)}
 vm.runInContext("selected="+i+";level="+l+";mode='demo';lobby()",context);
 click("Enter room →");click("Access terminal");assert.ok(find("Inspect evidence"));click("Inspect evidence");click("Go to terminal →");
 for(let j=0;j<3;j++){const q=rooms[i].stages[l].puzzles[j];const x=context.document.getElementById("answer");assert.equal(x.tagName,q.kind==="code"?"textarea":"input");if(q.kind==="code"){
 x.value=JSON.stringify(q.tests[0].expected);x.listeners.input();all(app).find(x=>x.tagName==="form").listeners.submit({preventDefault(){}});assert.equal(vm.runInContext("session.solved",context),1);assert.ok(all(app).find(x=>x.textContent.includes("tests passed.")));
 } const field=context.document.getElementById("answer");field.value=q.answer;field.listeners.input();const f=all(app).find(x=>x.tagName==="form");f.listeners.submit({preventDefault(){}})}
 click("Unlock exit →");let inp=context.document.getElementById("exit-code");inp.value=vm.runInContext("session.code.join('')",context);let f=all(app).find(x=>x.tagName==="form");f.listeners.submit({preventDefault(){}});assert.ok(all(app).find(x=>x.textContent==="ROOM ESCAPED"));assert.equal(vm.runInContext("session.phase",context),"escaped");
}
console.log("20 simulated DOM interaction paths passed, including failed code then correct code and exit.");
