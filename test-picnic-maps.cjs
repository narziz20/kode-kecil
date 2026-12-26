const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const {make,solution,trace,validate,kind,canPlace,toggle,switches} =
  vm.runInNewContext(fs.readFileSync('dist/picnic-levels.js','utf8')+';PicnicLevels');
const plans=new Set(), scores=[0,0,0,0,0];
const ports=mask=>mask&15;
let combinations=0;
for(let i=0;i<100;i++){
  const m=make(i), answer=solution(m);
  const key=answer.map(ports).join(',');
  assert(!plans.has(key),'Repeated road network on level '+(i+1));
  plans.add(key);
  if(i<50)continue;
  const {size,stock,river,mountains,signals,fixed,links,obstacles}=m;
  assert.equal(size,i<70?6:7);
  const {route,bad,reason}=trace(m,answer);
  assert.equal(reason,'');
  assert.equal(bad,null);
  assert.equal(route[0],m.start);
  assert.equal(route.at(-1),m.goal);
  assert(m.stops.every(j=>route.includes(j)));
  assert(!validate(m,fixed));
  assert.equal(JSON.stringify(m),JSON.stringify(make(i)));
  const used={straight:0,turn:0,tee:0,cross:0,bridge:0,tunnel:0};
  for(let k=1;k<route.length;k++){
    const a=route[k-1],b=route[k];
    const dx=b%size-a%size,dy=Math.floor(b/size)-Math.floor(a/size);
    assert.equal(Math.abs(dx)+Math.abs(dy),1);
    assert(answer[a] & (dx ? dx>0?2:8 : dy>0?4:1));
    assert(answer[b] & (dx ? dx>0?8:2 : dy>0?1:4));
  }
  const water=Object.keys(river).map(Number);
  assert.equal(water.length,stock.bridge?size:0);
  if(water.length){
    const direction=river[water[0]];
    assert([5,10].includes(direction));
    assert(water.every((j,k)=>river[j]===direction&&j===water[0]+k*(direction===5?size:1)));
  }
  assert.equal(mountains.length,stock.tunnel);
  assert.equal(signals.length>0,i>=70);
  if(i<60)assert(stock.bridge && !stock.tunnel);
  if(i>=60 && i<70)assert(stock.tunnel);
  if(i>=80)assert(stock.bridge && stock.tunnel && signals.length>=2);
  for(const [j,tile] of answer.entries()){
    assert.equal(canPlace(m,j,0),!fixed[j]&&!obstacles[j]);
    if(fixed[j]||obstacles[j])assert(!canPlace(m,j,10));
    if(mountains.includes(j)||river[j]){
      assert(!canPlace(m,j,10));
      assert(!canPlace(m,j,5));
      for(const orientation of [5,10]){
        assert.equal(canPlace(m,j,16|orientation),!!river[j]);
        assert.equal(canPlace(m,j,32|orientation),mountains.includes(j));
      }
      if(mountains.includes(j))assert.equal(kind(tile),'tunnel');
      if(river[j]&&tile){
        assert.equal(kind(tile),'bridge');
        assert.equal(ports(tile)^river[j],15);
      }
      if(tile){
        const wrong=answer.slice();
        wrong[j]=ports(tile);
        assert.equal(trace(m,wrong).reason,'terrain');
        wrong[j]=tile^15;
        assert(!validate(m,wrong),'Special tile cannot be sideways');
      }
    }else{
      assert(!canPlace(m,j,21));
      assert(!canPlace(m,j,42));
    }
    if(!tile)continue;
    assert(route.includes(j),'Road not visited on level '+(i+1));
    const omitted=answer.slice();
    omitted[j]=0;
    assert(!validate(m,omitted));
    if(!fixed[j]){
      assert(canPlace(m,j,tile));
      used[kind(tile)]++;
    }else if(signals.includes(j)){
      assert(!kind(tile) && (tile&128));
      assert.equal(ports(tile),ports(fixed[j]));
      const changed=answer.slice();
      changed[j]^=15;
      assert(!validate(m,changed));
    }else assert.equal(tile,fixed[j]);
  }
  assert.equal(JSON.stringify(used),JSON.stringify(stock));
  const taps=switches(m,fixed);
  assert.equal(taps.length>0,signals.length>0);
  scores[Math.floor(i/10)-5]+=Object.values(used).reduce((a,b)=>a+b,0)+taps.length;

  // Enumerate every possible tap combination, including states where an
  // already-green signal must be pressed to release a linked red one.
  for(let bits=0;bits<1<<signals.length;bits++){
    let attempt=answer;
    signals.forEach((j,k)=>{
      const neighbors=signals.filter((_,r)=>i>=90&&Math.abs(k-r)===1);
      assert.equal(JSON.stringify(links[j]),JSON.stringify(neighbors));
      if(bits&(1<<k))attempt=toggle(m,attempt,j);
    });
    const red=signals.filter(j=>attempt[j]&64);
    const trip=trace(m,attempt);
    if(red.length){
      assert.equal(trip.reason,'red');
      assert(red.includes(trip.bad));
      assert.equal(trip.route.at(-1),trip.bad);
      assert(!trip.route.slice(0,-1).some(j=>red.includes(j)));
    }else assert(validate(m,attempt));
    const taps=switches(m,attempt);
    assert.equal(taps.length,bits.toString(2).replaceAll('0','').length);
    assert.equal(taps.reduce((a,j)=>toggle(m,a,j),attempt).join(),answer.join());
    combinations++;
  }
}
assert(scores.slice(1).every((score,i)=>score>scores[i]),'Each group should add more work overall');
// Inventories are upper bounds. A shorter road must still cross a river
// and visit every tunnel, but doesn't have to use extra bridge pieces.
const riverPark=make(50);
riverPark.stock.bridge++;
assert(validate(riverPark,solution(riverPark)));
const shortPark=make(0), shortRoute=solution(shortPark);
shortPark.stock.bridge=1;
shortPark.river={0:10,1:10,2:10};
const bypass=trace(shortPark,shortRoute);
assert.equal(bypass.reason,'bridge');
assert(shortPark.river[bypass.bad]);
// Even a red light outside the shortest path must be cleared. The detour
// across the top of this tiny map connects the same pair of junctions.
const loop={size:4,start:4,goal:7,stops:[],fixed:[0,0,76,0,2,0,0,8,0,0,0,0,0,0,0,0],signals:[2],
  stock:{tee:2,turn:1,straight:1},obstacles:{}};
const ring=[0,6,76,0,2,11,11,8,0,0,0,0,0,0,0,0];
// The tiny detour consists of two bends, with its second bend carrying the light.
assert.equal(trace(loop,ring).reason,'red');
ring[2]=140;
assert(validate(loop,ring));
console.log('PASS: 100 distinct road networks, rivers, tunnels, editable terrain, blocked routes and '+combinations+' signal combinations.');
