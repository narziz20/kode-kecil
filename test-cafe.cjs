const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({GameSFX:{play(){}},setStatus(){},renderGame(){}});
for(const file of ['engine','art','animals','objects','goodies','actions-art','supplies-art','scenes-art','pictures','cafe']){
  vm.runInContext(fs.readFileSync('dist/'+file+'.js','utf8'),ctx);
}
const game=vm.runInContext('CafeGame',ctx);
const seen=new Set(),stages=new Set();
function pick(name,value){assert(game.action(name,value==null?undefined:String(value)),name);}
function place(food,slot){return game.drop(String(food),{dataset:{value:String(slot)}});}
function permutations(options,n){
  return n ? options.flatMap(value=>permutations(options,n-1).map(rest=>[value,...rest])) : [[]];
}
async function run(){
  assert.throws(()=>game.make(1434));
  assert.throws(()=>game.make(1485));
  for(let id=1435;id<1485;id++){
    const m=ctx.m=game.make(id),s=ctx.state={};
    game.init(m,s);
    const original=JSON.stringify(s);
    assert.equal(m.level,Math.floor((id-1435)/10));
    assert.equal(m.type,'cafe');
    assert(!seen.has(m.artName));
    seen.add(m.artName);
    // Compare actual conditions and orders even if their customer pictures differ.
    const key=m.guests.map(g=>g.mask+'-'+g.food).sort().join(' ');
    assert(!stages.has(key),'duplicate order sheet in '+id);
    stages.add(key);
    const solution=game.solution(m);
    assert(game.validate(m,solution));
    for(const answer of [s.answer,null,[],{...solution,meals:[]},{...solution,meals:Array(solution.meals.length)},
      {...solution,op:'bad'},{...solution,first:-1},{...solution,second:solution.first}]){
      assert(!game.validate(m,answer));
    }
    assert.match(game.clue(m,s),/kotak|Kotak/);
    assert(!place(-1,0));assert(!place(m.choices[0],-1));assert(!place(m.choices[0],42));
    assert.equal(JSON.stringify(s),original);
    const board=game.board(m,s);
    assert(!/undefined|NaN|\p{Emoji_Presentation}|\$\{/u.test(board));
    assert.equal((board.match(/data-drag-kind="cafe"/g)||[]).length,m.choices.length);
    assert.equal((board.match(/data-drop-kind="cafe"/g)||[]).length,solution.meals.length);
    // Exhaustively check the assignments for each possible pair of conditions.
    const possible=m.level===0||m.level===2?[solution.first]:m.features;
    let solutions=0;
    for(const first of possible)for(const second of m.level<2?[-1]:m.features){
      if(first===second)continue;
      for(const op of m.level===3?['and','or']:[solution.op]){
        for(const meals of permutations([...m.choices],solution.meals.length)){
          const servesAll=m.guests.every(g=>{
            const attributes=[0,1,2].filter(i=>g.mask&(1<<i));
            const firstMatch=attributes.includes(first), secondMatch=attributes.includes(second);
            let order=meals[1];
            if(op==='chain')order=firstMatch?meals[0]:secondMatch?meals[1]:meals[2];
            else if(op==='and'?firstMatch&&secondMatch:op==='or'?firstMatch||secondMatch:firstMatch)order=meals[0];
            return g.food===order;
          });
          assert.equal(game.validate(m,{first,second,op,meals}),servesAll);
          if(servesAll)solutions++;
        }
      }
    }
    assert.equal(solutions,m.level===3?2:1,'unique rule up to term order at '+id);

    // Reach the expected program using the actual edit controls, no answer injection.
    if(m.level===3 && s.answer.op!==solution.op)pick('cafeOperator');
    for(let i=0;i<2&&s.answer.first!==solution.first;i++)pick('cafeTrait',0);
    // Changing a trait already used on the other side swaps both traits.
    if(s.answer.second!==solution.second){
      if(m.features[(m.features.indexOf(s.answer.second)+1)%3]===s.answer.first){
        pick('cafeTrait',1);
        pick('cafeTrait',1);
        pick('cafeTrait',0);
      }else pick('cafeTrait',1);
    }
    assert.equal(s.answer.first,solution.first);
    assert.equal(s.answer.second,solution.second);
    for(const [i,food] of solution.meals.entries()){
      if(i%2){pick('cafeSelect',i);pick('cafeMeal',food);}
      else assert(place(food,i));
    }
    assert(game.validate(m,s.answer));
    await game.play(m,s,async()=>true);
    assert.equal(s.cafeServed,m.guests.length);
    assert.equal((game.board(m,s).match(/cafe-yum/g)||[]).length,m.guests.length);
    assert.match(game.clue(m,s),/cocok/);
    await game.play(m,s,async()=>false);
    assert.equal(s.cafeServed,1);
    assert(place(solution.meals[1],0));
    assert.equal(s.cafeServed,0);
    assert(!game.validate(m,s.answer));
    await game.play(m,s,async()=>true);
    assert.match(game.board(m,s),/cafe-review/);
    assert(game.clue(m,s).endsWith('?'));
    s.busy=true;
    assert(!place(solution.meals[0],0));
    assert(!game.action('cafeMeal',String(solution.meals[0])));
    s.busy=false;
    game.init(m,s);
    assert.deepEqual(game.make(id),m);
    assert.equal(JSON.stringify(s),JSON.stringify({...JSON.parse(original),busy:false}));
  }
}
run().then(()=>console.log('PASS: 50 distinct Kafe Si Koki challenges, all valid rule combinations, drag/tap edits, playback, retry, cancellation and reset.')).catch(e=>{console.error(e);process.exitCode=1;});
