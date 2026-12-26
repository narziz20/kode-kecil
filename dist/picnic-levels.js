'use strict';

const PicnicLevels = (() => {
  // Each path starts at row, column (zero-based) and follows compass letters.
  // The first path leads to the picnic. Side trips end at the apple and drink.
  // These examples set the inventory but aren't used to grade the player's map.
  const plans = [
    // A single gap, a rotated tile, then little corners and zigzags.
    '10EE', '01SS', '10EN', '02WS', '20EEN',
    '00SES', '12WSW', '20NNEE', '00ESES', '02WWSSE',
    // Longer routes with more choices of where to turn.
    '10EEES', '03SSWW', '32NNWWN', '00ESSEE', '23NWWSW',
    '31NEENN', '20NEESE', '01SSWSEE', '33NNWNWW', '00SSEENNES',
    // A T-junction leads to the first picnic supply.
    '20EEEE 22NN', '02SSSS 22EE', '30EEENN 32S', '04WWSSSW 22EE',
    '40NNEEEE 21NN', '10EEESSW 12NE', '34WWNNNW 22WWN',
    '03SSWWSS 23ESS', '40EENNEEN 22WWN', '14WSWSWW 22NNW',
    // One crossroads, then two separate forks.
    '20EEEE 22NN 22SS', '02SSSS 22WWN 22EE', '30EEENN 32NNW 32SE',
    '14WWWSS 12SSE 12NW', '40NNEEEE 22NNW 22SSE', '04SSWWWSS 23NNW 23SE',
    '00SSEEEE 21SS 23NN', '42NNWWNN 32EE 21NNE', '40EEENNNW 42NNW 23E',
    '01SSEESSW 21WSS 23NNE',
    // Find a route around obstacles and link two supplies in a larger park.
    '30EEEEENN 32NNW 32SSE', '05WWSSSWW 13EES 32NNW',
    '40NNEEEESS 22NNE 22SSW', '03SSWWSSSE 23EES 31EES',
    '50EEENNNNEE 52NNW 23ESS', '00EESSSEESS 22WWSS 22EEN',
    '45WWNNWWSSW 43SWW 21NEEN', '04SSWWSSWW 24ESS 22NWWN',
    '51NNNNEESSSEE 23EENN 23WS', '00SSEEESSEEN 22NNW 23NEES'
  ];
  // New parks share the same path notation. Each row also specifies the river
  // axis and lane, the mountain sites and the signal locations in tap order.
  const parks = [
    // Cross the river
    ['30EEEEENN 31NNWN 34SSE','V2','',''],
    ['00ESESSSES 01EEE 42WSWN','H2','',''],
    ['40NNEEEEEN 24SESS 24NWN','V2','',''],
    ['15NWSWSWWNWS 23SSS 13NWW','H3','',''],
    ['25NWSSWWWNNN 32SSW 31SWN','V3','',''],
    ['30EENNESSSEES 13ENE 13NW','H2','',''],
    ['05WSWWSEESSS 22SWSW 22WWN','V3','',''],
    ['15WNWSSSWNNNW 33SSE 32SWS','H2','',''],
    ['54WWNNWNWNNESEN 31WS 12EEE','V3','',''],
    ['53ENWWSWNNNW 44NNNN 21NWNE','H3','',''],
    // Dig through mountains
    ['03ESESWWSSSE 43ENES 43WS','','24',''],
    ['02WSESESWWW 32SES 23NESE','','31',''],
    ['00SSEESENEES 32SWS 33SEES','','44 10',''],
    ['51NWNEEENWNEN 13EE 31NNWN','','32 14',''],
    ['45SWNWWSWNNW 31NNW 31ENNN','V3','12',''],
    ['03SWWNWSSEESSS 42WW 42EEE','H3','44',''],
    ['04SESWWWSWNNNW 25SS 21WSSS','V3','11 40',''],
    ['01WSEESSESWWNWS 42SEE 43EE','H2','11 44',''],
    ['10SEEESWWWSES 33EEN 33SESE','V2','21',''],
    ['02WWSEESSENNNEES 33SWS 32WW','H2','04 31',''],
    // Stop at red lights
    ['56WNNWWWNWWS 22NNW 22ENNE','','','55'],
    ['04SWWSSESSSWN 22WSW 53ESEE','','','65'],
    ['61NEESENNNESE 34NENE 34WNNN','','','44 13'],
    ['50ESEEENNNNEEN 64EE 25NWWN','H4','','62'],
    ['56NNNWSWWNNWWWN 11SWSS 25WNN','','14','36 10'],
    ['00EESWWSEESSESEEE 55SE 55NE','H3','11','21'],
    ['66WWWWWNWNENNNNW 11WSS 11EEN','V4','65','20 63'],
    ['63NWWWNEEEEENEN 41NNWN 35NNWN','','25 44','31 15'],
    ['61WNNEEEEENWWWWNNN 45ES 35NNN','V4','32','11 46'],
    ['10ENEESSSWSEEENE 45ESWS 33ENNN','H2','43 02','13 56'],
    // Combine the three challenges
    ['61NWNEENEENEENN 25SSE 25NNWS','V3','15','35 50'],
    ['63WNWNENNNNESSEEE 25NNW 02WW','H3','22 24','12 62'],
    ['16WNWWWWSESWSSSSW 61EEE 01WSS','V3','41','51 05'],
    ['50ESENEENWNENNNEE 33NNW 44ESS','H2','05 55','53 04'],
    ['56SWWWNNWWNNNEEEEN 41SWS 41WNN','V2','64','65 11 50'],
    ['01WSSENENESESSSSENN 55SWWW 55ES','H4','64 34','63 00 24'],
    ['03EESSWWNWWSESSSS 15ESSS 42WNWS','V4','32 26','52 05 11'],
    ['03SSSSSENNNNNEESWSE 53WWWS 54SE','H4','05 33','13 50 64'],
    ['56WSWWNNWNNESEESENNNN 42WW 42SSW','V4','36 41','52 16 65'],
    ['05ESSSSSWWNENNWWSSSWS 56SW 52WNW','H3','55 16','26 51 66'],
    // Linked traffic lights
    ['66WWNEENWNWWWWWN 31SSWN 31NNWN','V3','32','21 11 10'],
    ['46SSWWWWNNENNNWWWS 11NEE 62WWN','H3','12 61','23 13 02'],
    ['62WNWNEEEENNWWWWNNE 24EES 24NNE','V3','10','41 42 22'],
    ['65NWNNNNNWWSSESSWWWS 02WW 04EES','H3','01 44','12 22 23'],
    ['02WWSEEEEEESWSSSENN 45WWSS 10SS','V4','46 13','12 11 01'],
    ['40SSEENWNEEENENNNWW 35ENNN 35SSSE','H2','04 16','43 42 41 51'],
    ['05SWWNWSWWSSEESSSEEE 52EN 52WNWSS','V4','63 50 11','31 41 42 32'],
    ['04SSSSSSWNWNNNNNWSSSWS 52SWW 64EE','H2','11 14','34 44 54 53'],
    ['02WWSEEEEEESSWWWWSEEEE 44SS 42WWSS','V3','50 45','26 36 35 34'],
    ['36SSSWNNNNENWWSSWWSSWWS 65WW 16NWWW','H4','56 64 04','35 25 15 05']
  ];

  const directions = 'NESW';
  const ports = [1,2,4,8], opposite = [4,8,1,2];
  const kinds = [null,null,null,'turn',null,'straight','turn','tee',null,'turn','straight','tee','turn','tee','tee','cross'];
  // A tile's four low bits are always its road ports, including on a bridge,
  // inside a tunnel and under a light. Higher bits describe the feature.
  const BRIDGE=16, TUNNEL=32, RED=64, GREEN=128;
  const kind = tile => {
    if (!Number.isInteger(tile)) return null;
    if (tile === (BRIDGE|5) || tile === (BRIDGE|10)) return 'bridge';
    if (tile === (TUNNEL|5) || tile === (TUNNEL|10)) return 'tunnel';
    return kinds[tile] || null;
  };
  function canPlace(m,i,tile) {
    if (!Number.isInteger(i) || m.fixed[i] !== 0 || m.obstacles[i]) return false;
    if (tile === 0) return true;
    const piece = kind(tile);
    if (m.river?.[i]) return piece === 'bridge';
    if (m.mountains?.includes(i)) return piece === 'tunnel';
    return !!piece && piece !== 'bridge' && piece !== 'tunnel';
  }

  function toggle(m,roads,i) {
    const next = roads.slice();
    if (m.signals?.includes(i)) {
      for (const lamp of [i,...m.links[i]]) next[lamp] ^= RED|GREEN;
    }
    return next;
  }
  // A player never needs to tap the same light twice. Test subsets in order
  // of increasing size so a hint can suggest a shortest way to fix the lights.
  function switches(m,roads) {
    if (!m.signals?.length) return [];
    const queue = [[roads,[],0]];
    for (const [map,taps,first] of queue) {
      if (m.signals.every(i=>map[i]&GREEN)) return taps;
      for (let j=first; j<m.signals.length; j++) {
        const i=m.signals[j];
        queue.push([toggle(m,map,i),taps.concat(i),j+1]);
      }
    }
    throw Error('Lampu tidak dapat diatur');
  }

  function neighbor(i,side,n) {
    if (side === 1 && i % n === n-1 || side === 3 && i % n === 0) return -1;
    return i + [-n,1,n,-1][side];
  }
  function layout(index,size) {
    const roads = Array(size*size).fill(0);
    const plan = plans[index] || parks[index-plans.length][0];
    const paths = plan.split(' ');
    const first = line => Number(line[0])*size + Number(line[1]);
    const start = first(paths[0]);
    const [goal,...stops] = paths.map(line => {
      let i = first(line);
      for (const letter of line.slice(2)) {
        const side = directions.indexOf(letter), next = neighbor(i,side,size);
        if (roads[next] !== 0) throw Error('Invalid picnic path at '+index+' '+line+' from '+i+' to '+next);
        roads[i] |= ports[side];
        roads[next] |= opposite[side];
        i = next;
      }
      return i;
    });
    const terrain = index<plans.length ? {} : features(index,size,roads);
    return {roads,start,goal,stops,...terrain};
  }

  function features(index,size,roads) {
    const [,water,hills,lamps]=parks[index-plans.length];
    const cells=text=>text ? text.split(' ').map(rc=>Number(rc[0])*size+Number(rc[1])) : [];
    const river={}, mountains=cells(hills), signals=cells(lamps), links={};
    if(water) {
      const vertical=water[0]==='V', lane=Number(water[1]);
      for(let k=0;k<size;k++) {
        const i=vertical?k*size+lane:lane*size+k;
        river[i]=vertical?5:10;
        if (roads[i]) roads[i]|=BRIDGE;
      }
    }
    for(const i of mountains) roads[i]|=TUNNEL;
    const linked=index>=90;
    signals.forEach((i,j)=>{
      roads[i]|=GREEN;
      links[i]=linked?signals.filter((_,k)=>Math.abs(j-k)===1):[];
    });
    return {river,mountains,signals,links};
  }
  function lightSetup(m) {
    // Begin at all-green, then apply a reversible scramble. The last parks
    // require more taps, sometimes including a currently green light.
    const {picnicIndex:index,signals}=m;
    if(!signals?.length)return;
    const mix=index<90 ? (index%3===1?1:(1<<signals.length)-1)
      : [2,1,5,3,7,9,6,13,11,15][index-90];
    let setup=m.fixed;
    signals.forEach((lamp,k)=>{
      if(mix & (1<<k))setup=toggle(m,setup,lamp);
    });
    m.fixed=setup;
  }

  function make(picnicIndex) {
    if (!Number.isInteger(picnicIndex) || picnicIndex < 0 || picnicIndex >= plans.length+parks.length)
      throw RangeError('Nomor piknik di luar jalur');
    const tier = Math.floor(picnicIndex / 10), size = [3,4,5,5,6,6,6,7,7,7][tier];
    const {roads,start,goal,stops,...terrain} = layout(picnicIndex,size);
    const stock = {straight:0,turn:0,tee:0,cross:0}, obstacles = {};
    if (terrain.river) Object.assign(stock,{bridge:0,tunnel:0});
    const fixed = Array(roads.length).fill(0);
    // Scatter scenery only outside the solution. Leave some free grass for
    // experimenting, with more choices in each larger park.
    let seed = picnicIndex + 1;
    function random(n) {
      seed = (Math.imul(1664525,seed)+1013904223) >>> 0;
      return Math.floor(n * seed / 4294967296);
    }
    const grass = [], links = [];
    roads.forEach((tile,i) => {
      if (!tile) {if (!terrain.river?.[i]) grass.push(i);}
      else if (!kind(tile)) fixed[i] = tile;
      else if (kind(tile) === 'straight' || kind(tile) === 'turn') links.push(i);
    });
    // One built-in landmark on longer routes. Always let the child build the forks.
    if (tier >= 2 && tier<5 && links.length >= 6) {
      const i = links[random(links.length)];
      fixed[i] = roads[i];
    }
    roads.forEach((tile,i) => { if (tile && !fixed[i]) stock[kind(tile)]++; });
    const clearings = [1,4,6,7,10,8,9,11,12,13][tier];
    const scenery = ['tree','tree','flowers','rock','pond','tree'];
    while (grass.length > clearings) {
      const i = grass.splice(random(grass.length),1)[0];
      obstacles[i] = scenery[(picnicIndex + grass.length) % scenery.length];
    }
    const map={picnicIndex,size,start,goal,stops,stock,fixed,obstacles,...terrain};
    lightSetup(map);
    return map;
  }
  function solution(m) {
    return layout(m.picnicIndex,m.size).roads;
  }

  // Only drive over paired road ends. Breadth-first paths let the car pick up
  // the nearest supply, turn back at a dead end, and follow a different branch.
  function survey(m,roads,from) {
    const paths = new Map([[from,[from]]]);
    let fault = null;
    for (const [i,path] of paths) {
      ports.forEach((port,side) => {
        if (!(roads[i] & port)) return;
        const j = neighbor(i,side,m.size);
        if (roads[j] & opposite[side]) {
          if (!paths.has(j)) paths.set(j,path.concat(j));
        } else if (!fault) {
          if (j < 0 || j >= roads.length || m.obstacles[j]) {
            fault = {path,bad:i,reason:'blocked'};
          } else if (m.river?.[j] || m.mountains?.includes(j)) {
            fault = {path,bad:j,reason:m.river?.[j]?'bridge':'tunnel'};
          } else if (!roads[j]) {
            fault = {path,bad:j,reason:'gap'};
          } else {
            fault = {path,bad:m.fixed[j] ? i : j,reason:'turn'};
          }
        }
      });
    }
    return {paths,fault};
  }
  function trace(m,roads) {
    const route = [m.start];
    function result(reason,bad) {
      // A signal can be on a shared road before the fork to a picnic supply.
      // Stop at the first red light on the actual drive, even on a retry.
      if (m.signals?.length && route.length>1) {
        const k=route.findIndex(i=>roads[i]&RED);
        if (k>=0) return {route:route.slice(0,k+1),bad:route[k],reason:'red'};
      }
      return {route,bad,reason};
    }
    if (!Array.isArray(roads) || roads.length !== m.fixed.length) return result('invalid',m.start);
    const left = {...m.stock};
    for (let i = 0; i < roads.length; i++) {
      const tile = roads[i];
      if (tile === m.fixed[i]) continue;
      if (m.signals?.includes(i) && tile === (m.fixed[i]^(RED|GREEN))) continue;
      if (m.fixed[i] || m.obstacles[i] || !kind(tile)) return result('invalid',i);
      if (!canPlace(m,i,tile)) return result('terrain',i);
      if (m.river?.[i] === (tile&15)) return result('bridge',i);
      if (--left[kind(tile)] < 0) return result('stock',i);
    }
    const todo = new Set(m.stops);
    for (;;) {
      const {paths,fault} = survey(m,roads,route.at(-1));
      const stop = Array.from(paths.keys()).find(i => todo.has(i));
      if (stop !== undefined) {
        route.push(...paths.get(stop).slice(1));
        todo.delete(stop);
        continue;
      }
      if (fault) {
        route.push(...fault.path.slice(1));
        return result(fault.reason,fault.bad);
      }
      if (todo.size) return result('stop',todo.values().next().value);
      if (!paths.has(m.goal)) return result('goal',m.goal);
      const stray = roads.findIndex((tile,i) => tile && !paths.has(i));
      if (stray >= 0) return result('stray',stray);
      if (left.tunnel) return result('tunnel',m.mountains.find(i=>!roads[i]));
      if (m.stock.bridge && left.bridge === m.stock.bridge) {
        // An alternate route may need fewer bridges, but still has to cross.
        const water=Object.keys(m.river).map(Number);
        const nearRoad=water.find(i=>ports.some((_,d)=>paths.has(neighbor(i,d,m.size))));
        return result('bridge',nearRoad??water[0]);
      }
      // A connected loop could let the shortest path skip a red light.
      // Visit the first such light before heading to the basket.
      const red=m.signals?.find(i=>roads[i]&RED);
      if (red !== undefined) {
        route.push(...paths.get(red).slice(1));
        return result('red',red);
      }
      route.push(...paths.get(m.goal).slice(1));
      return result('',null);
    }
  }
  const validate = (m,roads) => trace(m,roads).reason === '';
  return {make,solution,validate,trace,kind,canPlace,toggle,switches};
})();
