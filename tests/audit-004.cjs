// 独立参考计算及双稳态对照。
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const s={module:{exports:{}}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../demo/DNA-GENESIS-004.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1],s);
const {World,preset}=s.module.exports;let count=0;
for(let n of [1,3,9,33,127,512]){let rows=Array.from({length:n},(_,i)=>[i%2,(i*7+1)%n,(i*11+2)%n]);let w=new World(rows);for(let t=0;t<100;t++){let expected=rows.map(([v,a,b])=>[rows[a][0]&&rows[b][0]?0:1,a,b]);w.step();assert.equal(JSON.stringify(w.rows),JSON.stringify(expected));rows=expected;count+=n}}
let w=new World(preset('latch'));let initial=JSON.stringify(w.rows);for(let t=0;t<100;t++)w.step();assert.equal(JSON.stringify(w.rows),initial);w.rows[2][0]=0;w.rows[3][0]=1;let other=JSON.stringify(w.rows);for(let t=0;t<100;t++)w.step();assert.equal(JSON.stringify(w.rows),other);assert.notEqual(initial,other);assert.throws(()=>w.wire(0,99,0));assert.throws(()=>w.load([[1,0,2]]));console.log('PASS',count,'位比较；双稳态各100步；非法引用拒绝');
