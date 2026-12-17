const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const html=fs.readFileSync(__dirname+"/breakout.html","utf8");
const scripts=[...html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
assert.equal(scripts.length,3);
const rooms=JSON.parse(scripts[0]);
const moduleBox={exports:{}};
vm.runInNewContext(scripts[1],{module:moduleBox});
const E=moduleBox.exports;
assert.equal(rooms.length,5);assert.equal(rooms.flatMap(r=>r.stages).length,20);
let cases=0;
for(let i=0;i<5;i++)for(let l=0;l<4;l++){
 const st=rooms[i].stages[l];assert.equal(st.puzzles.length,3);assert.ok(st.evidence.length>2);
 for(const mode of E.modes){
  let s=E.create(i,l,mode,1000,()=>0.4);
  assert.equal(E.answer(s,st.puzzles[0],st.puzzles[0].answer,1000),"locked");
  assert.equal(E.exit(s,"444",1000),"locked");assert.ok(E.inspect(s,1000));
  assert.equal(E.hint(s,1000),mode!=="assessment");assert.equal(E.hint(s,1000),false);
  for(let j=0;j<3;j++){
   const q=st.puzzles[j];if(q.options)assert.ok(q.options.includes(q.answer));assert.equal(E.answer(s,q,"invalid answer",1000),"wrong");
   assert.equal(E.answer(s,q,q.answer,1000),"correct");assert.equal(s.solved,j+1);
  }
  assert.equal(E.exit(s,"111",1000),"wrong");assert.equal(E.exit(s,"444",1000),"escaped");assert.equal(E.score(s),400-40-(mode==="assessment"?0:20));assert.equal(E.report(s,rooms[i],1000).codingStatus,"Not assessed by browser");cases++;
  let expired=E.create(i,l,mode,1000);assert.equal(E.tick(expired,1000+600000),mode==="demo"?"active":"expired");
 }
}
console.log(cases+" mission/mode engine paths passed (20 challenges × 3 modes).");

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
 for(let j=0;j<3;j++){const q=rooms[i].stages[l].puzzles[j];if(q.options)click(q.answer);else{const x=context.document.getElementById("answer");x.value=q.answer;x.listeners.input()}const f=all(app).find(x=>x.tagName==="form");f.listeners.submit({preventDefault(){}})}
 click("Unlock exit →");let inp=context.document.getElementById("exit-code");inp.value=vm.runInContext("session.code.join('')",context);let f=all(app).find(x=>x.tagName==="form");f.listeners.submit({preventDefault(){}});assert.ok(all(app).find(x=>x.textContent==="ROOM ESCAPED"));assert.equal(vm.runInContext("session.phase",context),"escaped");
}
console.log("20 simulated DOM interaction paths passed: lobby → evidence → 3 puzzles → keypad → result.");
