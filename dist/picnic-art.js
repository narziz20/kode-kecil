'use strict';

// Tiles share a 100-unit square. Ports N, E, S, W use bits 1, 2, 4, 8.
const PicnicArt = (() => {
  const svg = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
  const arms = ['M50 0V50','M100 50H50','M50 100V50','M0 50H50'];
  const turns = [3,6,12,9];
  function road(mask) {
    if (!mask) return svg('');
    const turn = turns.indexOf(mask);
    const junction = mask === 15 || [7,11,13,14].includes(mask);
    // Draw all branches in one pass per layer so no kerb crosses a junction.
    const path = turn >= 0 ? 'M50 0V16A34 34 0 0 0 84 50H100'
      : mask === 5 ? 'M50 0V100' : mask === 10 ? 'M0 50H100'
      : arms.filter((_,i) => mask & (1 << i)).join('');
    const dash = turn >= 0 ? '12 16.47' : '12 13';
    return svg(`<g transform="rotate(${turn < 0 ? 0 : 90 * turn} 50 50)" fill="none">
      <path d="${path}" stroke="#bc9d72" stroke-width="64"/>
      <path d="${path}" stroke="#fff1c5" stroke-width="61"/>
      <path d="${path}" stroke="#475770" stroke-width="51"/>
      <path d="${path}" stroke="#61738f" stroke-width="46"/>
      <path d="${path}" stroke="#fff6cd" stroke-width="4.4" stroke-linecap="butt" stroke-dasharray="${junction ? '13 50' : dash}" stroke-dashoffset="${turn >= 0 ? -8.23 : -6.5}"/>
    </g>`);
  }

  const carBody = `<g fill="#273652">
      <rect x="15" y="18" width="21" height="64" rx="6"/><rect x="65" y="18" width="21" height="64" rx="6"/>
    </g>
    <path d="M5 35Q5 23 20 23H67Q96 22 96 43V57Q96 78 67 77H20Q5 77 5 65Z" fill="#e82c47" stroke="#922642" stroke-width="3"/>
    <path d="M9 37Q9 27 21 27H71Q93 27 93 43V55Q93 70 71 70H20Q9 70 9 62Z" fill="#ff564f"/>
    <path d="M22 29H48Q74 29 74 50T48 71H22Q15 67 15 50T22 29Z" fill="#344566" stroke="#bd2b43" stroke-width="2.5"/>
    <path d="M23 32H50Q70 32 70 50T50 68H23Q18 64 18 50T23 32Z" fill="#81e4fa"/>
    <path d="M22 40L30 32H40L20 52ZM49 50L63 36L67 41L53 55Z" fill="#e0ffff"/>
    <path d="M32 26H53Q60 50 53 74H32Q25 50 32 26Z" fill="#f83844" stroke="#ad2743" stroke-width="2.5"/>
    <path d="M35 31H50Q54 44 52 61Q41 64 33 59Q31 46 35 31Z" fill="#ff6861"/>
    <path d="M36 33H48M77 31Q83 32 85 35" fill="none" stroke="#ffc4a7" stroke-width="3"/>
    <path d="M61 30L58 22Q58 15 66 16L69 22L67 28ZM61 70L58 78Q58 85 66 84L69 78L67 72Z" fill="#ff5a4b" stroke="#ae2a42" stroke-width="2.4"/>
    <path d="M9 33V39M9 61V67" stroke="#ffbc45" stroke-width="5"/>
    <path d="M88 35L90 40M90 60L88 65" stroke="#ffc935" stroke-width="10"/>
    <path d="M88 35L90 40M90 60L88 65" stroke="#fffbd4" stroke-width="5.5"/>
    <path d="M90 46Q93 50 90 54" fill="none" stroke="#70223a" stroke-width="3.5"/>`;
  const car = () => svg(carBody);

  const basket = `<ellipse cx="50" cy="90" rx="40" ry="6" fill="#365451" opacity=".19"/>
    <path d="M64 55L71 6" stroke="#7b4334" stroke-width="5"/>
    <path d="M71 7L95 19L68 26Z" fill="#ff4053" stroke="#ac2844" stroke-width="3"/>
    <path d="M25 56C25 6 68 6 70 56" stroke="#834225" stroke-width="10" fill="none"/>
    <path d="M25 56C25 6 68 6 70 56" stroke="#ffb647" stroke-width="4.5" fill="none"/>
    <g transform="rotate(-31 27 44)">
      <rect x="16" y="18" width="21" height="49" rx="11" fill="#ffbd52" stroke="#a45a29" stroke-width="3"/>
      <path d="M18 30L28 34M18 41L28 45" stroke="#c37731" stroke-width="4"/>
    </g>
    <path d="M70 42Q67 25 84 28Q80 40 70 42" fill="#5cbb46" stroke="#317748" stroke-width="3"/>
    <path d="M70 40C52 29 45 51 61 62H79C94 40 79 30 70 40Z" fill="#ff4e50" stroke="#af2e3d" stroke-width="3"/>
    <path d="M58 45L61 42" stroke="#ffbc9a" stroke-width="4"/>
    <path d="M11 54H89L82 82Q81 90 72 90H28Q19 90 18 82Z" fill="#df8234" stroke="#884126" stroke-width="4"/>
    <path d="M16 55H84L78 80Q78 84 72 84H28Q22 84 22 80Z" fill="#ffbc4e"/>
    <path d="M21 70H79M24 80H76M28 62L32 84M42 62L43 85M57 62L56 85M71 62L67 84" fill="none" stroke="#d98634" stroke-width="4"/>
    <rect x="7" y="48" width="86" height="13" rx="6" fill="#ffcc65" stroke="#914426" stroke-width="4"/>
    <path d="M18 46H53L50 72L42 68L34 74L26 68L18 72Z" fill="#fffbed" stroke="#c82d48" stroke-width="2.5"/>
    <path d="M18 46H27V55H18ZM35 46H44V55H35ZM27 55H35V63H27ZM44 55H52L51 63H44ZM18 63H27V68L18 72ZM35 63H44V69L42 68L35 73Z" fill="#ff4e62"/>`;
  const scenes = {
    goal:basket,
    apple:`<path d="M48 35Q50 19 39 9" stroke="#76452c" fill="none" stroke-width="8"/>
      <path d="M50 27Q51 5 80 7Q74 30 50 27Z" fill="#77cf43" stroke="#2e8645" stroke-width="4"/>
      <path d="M50 33C30 20 6 30 10 57C13 79 29 99 50 90C71 99 87 79 90 57C94 30 70 20 50 33Z" fill="#db2646" stroke="#9b2242" stroke-width="4"/>
      <path d="M50 36C32 25 12 32 14 51C19 77 42 87 62 78C81 71 92 43 76 34Q66 27 50 36Z" fill="#ff5151"/>
      <path d="M24 51Q25 40 35 40" stroke="#ffceac" stroke-width="7" fill="none"/>`,
    drink:`<path d="M48 39L60 13L78 8" stroke="#653576" stroke-width="11" fill="none"/>
      <path d="M48 39L60 13L78 8" stroke="#ea66ba" stroke-width="5.5" fill="none"/>
      <path d="M17 33H83L74 84Q73 93 64 93H36Q27 93 26 84Z" fill="#1397ce" stroke="#214d87" stroke-width="4"/>
      <path d="M22 39H74L67 79Q66 85 57 85H31Z" fill="#47d8ff"/>
      <path d="M31 48L35 74" stroke="#adf5ff" stroke-width="5"/>
      <rect x="12" y="27" width="76" height="14" rx="7" fill="#f9ffff" stroke="#214d87" stroke-width="4"/>
      <circle cx="52" cy="64" r="15" fill="#fff8bd" stroke="#fc8943" stroke-width="4"/>
      <path d="M52 52V76M42 58L62 70M42 70L62 58" stroke="#ffb531" stroke-width="4"/>`,
    tree:`<ellipse cx="50" cy="87" rx="34" ry="8" fill="#4f9850" opacity=".34"/>
      <path d="M45 48H56L61 87Q50 92 39 87Z" fill="#c17b42" stroke="#825238" stroke-width="4"/>
      <path d="M50 6Q71 5 76 29C102 42 87 80 61 71Q48 80 35 70C7 76 0 40 23 29Q27 6 50 6Z" fill="#279859" stroke="#217651" stroke-width="4"/>
      <path d="M50 9Q68 8 73 31C90 36 88 62 66 58Q54 65 41 56C24 70 5 43 26 31Q30 10 50 9Z" fill="#59ca50"/>
      <path d="M29 30Q39 3 61 16Q71 22 63 27Q46 24 44 37Q33 44 29 30Z" fill="#a2e251"/>
      <path d="M36 22L41 19" stroke="#e1fb92" stroke-width="5"/>`,
    pond:`<path d="M7 56C3 34 27 10 49 23C62 31 62 18 81 29C100 39 97 76 67 80C40 87 9 78 7 56Z" fill="#ffe2a1" stroke="#c2ac65" stroke-width="3"/>
      <path d="M12 53C12 35 31 19 49 29C64 37 67 24 80 35C97 49 85 73 64 75C43 80 13 72 12 53Z" fill="#20a3ca"/>
      <path d="M15 56C17 39 31 28 47 35C62 44 65 31 79 41C93 54 84 71 62 74C44 78 16 72 15 56Z" fill="#4ad9ed"/>
      <path d="M27 48Q30 44 38 44M51 63H59M67 57H75" fill="none" stroke="#c5fcff" stroke-width="4"/>
      <path d="M33 65L42 57A13 10 0 1 0 46 66Z" fill="#84cf46" stroke="#37994e" stroke-width="2.5"/>`,
    rock:`<ellipse cx="51" cy="80" rx="43" ry="8" fill="#529a52" opacity=".32"/>
      <path d="M8 62L26 31L51 16L74 25L91 56L84 76L62 82H24L10 76Z" fill="#778397" stroke="#536278" stroke-width="4"/>
      <path d="M11 62L28 33L51 19L72 27L56 53L30 69Z" fill="#b7c6cf"/>
      <path d="M15 61L30 36L45 27L33 49L26 58Z" fill="#e9f2f1"/>
      <path d="M57 54L72 28L86 56L78 67L56 71Z" fill="#92a5b7"/>
      <path d="M60 80L68 67L84 62L95 78L88 84H65Z" fill="#b0c1ca" stroke="#536278" stroke-width="3"/>`,
    flowers:`<path d="M47 86Q16 88 9 60Q37 60 47 86M50 86Q61 60 89 62Q81 86 50 86Z" fill="#52bf48" stroke="#269452" stroke-width="3.5"/>
      <path d="M49 84L33 40M49 84L71 51" stroke="#288b51" stroke-width="6"/>
      ${[[35,37,1,'#fffaf0'],[71,50,.77,'#ff82a1']].map(([x,y,k,color])=>`<g transform="translate(${x} ${y}) scale(${k})">
        ${[0,72,144,216,288].map(a=>`<ellipse transform="rotate(${a})" cy="-14" rx="10" ry="14" fill="${color}"/>`).join('')}
        <circle r="11" fill="#ffd446" stroke="#ee9d28" stroke-width="3"/></g>`).join('')}`
  };
  const scene = kind => svg(scenes[kind] || '');

  // Water and road masks describe their own direction. A bridge crossing a
  // vertical river therefore uses the horizontal road drawing, and vice versa.
  const along = (mask,body) => (mask & 15) === 5 ? body : `<g transform="rotate(90 50 50)">${body}</g>`;
  function river(mask) {
    return svg(along(mask,`<path d="M10-2V5C10 31 24 42 12 69Q10 80 10 95V102H90V95C90 67 74 61 86 32Q90 22 90 5V-2" fill="#ffeaa7" stroke="#7dc569" stroke-width="3"/>
      <path d="M16-2V6C16 32 30 41 18 70Q16 81 16 95V102H84V95C84 70 68 60 80 31Q84 21 84 4V-2" fill="#32dce6"/>
      <path d="M21-2V6C21 29 37 42 23 71Q21 83 21 95V102H79V95C79 72 63 61 75 29Q79 19 79 4V-2" fill="#28b7ec"/>
      <path d="M39-2C39 28 55 42 41 71Q39 80 39 102H65C65 77 53 65 62 37Q65 23 65-2" fill="#28a6ea"/>
      <g fill="none" stroke="#baffff" stroke-width="4">
        <path d="M25 16Q33 23 41 16M57 39Q63 45 69 39M30 77Q38 84 46 77M58 90H65"/>
        <path d="M47 57H53M61 21H66M34 37H38" opacity=".72"/>
      </g>
      <path d="M6 56L4 47M6 56L13 49M93 80L89 75M93 80L97 71" fill="none" stroke="#57b654" stroke-width="4"/>`));
  }

  // A short strip of asphalt at each end meets the standard road exactly.
  const approach = `<path d="M18 0H82V100H18Z" fill="#bc9d72"/>
    <path d="M19.5 0H80.5V100H19.5Z" fill="#fff1c5"/>
    <path d="M24.5 0H75.5V100H24.5Z" fill="#475770"/>
    <path d="M27 0H73V100H27Z" fill="#61738f"/>
    <path d="M50 0V100" stroke="#fff6cd" stroke-width="4.4" stroke-dasharray="12 13" stroke-linecap="butt" stroke-dashoffset="-6.5"/>`;
  function bridge(mask) {
    const rail = `<rect x="14" y="8" width="10" height="84" rx="4" fill="#b46238" stroke="#773d2e" stroke-width="3"/>
      <path d="M18 10V90" stroke="#ffcb77" stroke-width="3"/>
      ${[12,50,88].map(y=>`<rect x="10" y="${y-7}" width="17" height="14" rx="4" fill="#f1994d" stroke="#783c2a" stroke-width="3"/><path d="M15 ${y-2}h6" stroke="#ffe5a1" stroke-width="3"/>`).join('')}`;
    return svg(along(mask,`${approach}
      <rect x="12" y="11" width="78" height="81" rx="7" fill="#1f5586" opacity=".35"/>
      <rect x="19" y="7" width="62" height="86" rx="4" fill="#ffcc74" stroke="#924d30" stroke-width="4"/>
      <path d="M24 22H76V36H24ZM24 50H76V64H24ZM24 78H76V91H24Z" fill="#f5a34e"/>
      <path d="M24 22H76M24 36H76M24 50H76M24 64H76M24 78H76" stroke="#b66939" stroke-width="3"/>
      <path d="M30 13H48M47 42H68M30 70H48" stroke="#ffecad" stroke-width="4"/>
      ${rail}<g transform="translate(100) scale(-1 1)">${rail}</g>`));
  }

  const peak = `<path d="M5 81L26 37Q31 29 37 39L42 45L57 16Q63 6 70 19L96 81Q98 89 88 89H13Q2 89 5 81Z" fill="#8075bd" stroke="#494980" stroke-width="4"/>
    <path d="M8 82L29 38Q31 35 35 40L43 53L59 17Q62 13 64 16L52 51L61 63L51 84Z" fill="#b7afe7"/>
    <path d="M48 40L59 17Q63 10 68 20L78 43L67 37L60 45L55 38Z" fill="#fffef4"/>
    <path d="M21 55L29 38Q31 35 35 40L41 51L33 48L29 54L26 50Z" fill="#f5fbff"/>
    <path d="M5 82Q0 72 12 72Q22 60 32 76Q45 73 48 85Q51 74 65 77Q70 64 80 70Q93 63 97 82Q98 90 86 90H14Q5 90 5 82Z" fill="#7ad150" stroke="#328156" stroke-width="3"/>
    <path d="M12 78Q19 68 25 77M75 77Q82 70 88 76" fill="none" stroke="#c6ee70" stroke-width="4"/>`;
  const mountain = () => svg(peak);
  function tunnel(mask) {
    const portal = `<path d="M19 86V78C19 48 81 48 81 78V86Z" fill="#d7d2ec" stroke="#4d507a" stroke-width="4"/>
      <path d="M27 86V80C27 58 73 58 73 80V86Z" fill="#1b1938" stroke="#55547b" stroke-width="3"/>
      <path d="M50 56V63M26 64L31 69M74 64L69 69" stroke="#817eaa" stroke-width="3" fill="none"/>
      <path d="M32 85L43 78H57L68 85Z" fill="#414562"/>
      <path d="M50 83V87" stroke="#fff6cd" stroke-width="4"/>`;
    const hill=(mask & 15)===5
      ? '<path d="M4 50Q5 32 24 30L39 13Q48 6 59 15L85 28Q99 36 94 61Q90 77 77 83L49 87Q4 82 4 50Z" fill="#9388cf" stroke="#504887" stroke-width="4"/><path d="M9 49Q14 38 24 38L31 44L23 46L23 53L16 51L11 59Z" fill="#fffef4"/><path d="M63 49L78 31L86 44L81 49L75 45L73 51Z" fill="#c9c2f0"/>'
      : `<g transform="translate(-4 -9) scale(1.08 1.13)">${peak}</g>`;
    return svg(`${along(mask,approach)}${hill}
      ${along(mask,`<g transform="translate(0 100) scale(1 -1)">${portal}</g>${portal}`)}`);
  }
  function light(green) {
    return svg(`<rect x="20" y="3" width="60" height="94" rx="18" fill="#ffca44" stroke="#313352" stroke-width="5"/>
      <rect x="25" y="8" width="50" height="84" rx="14" fill="#272745"/>
      <circle cx="50" cy="30" r="19" fill="${green?'#653949':'#ff3f4f'}"/>
      <circle cx="50" cy="70" r="19" fill="${green?'#15c779':'#2e5656'}"/>
      ${green?'<path d="M39 70L47 78L61 62" fill="none" stroke="white" stroke-width="7"/>':
        '<path d="M39 30H61" stroke="white" stroke-width="8"/>'}`);
  }

  function toy() {
    return `<g stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 100Q92 106 153 78" stroke="#fff1c5" stroke-width="24" fill="none"/>
      <path d="M22 100Q92 106 153 78" stroke="#60738b" stroke-width="18" fill="none"/>
      <path d="M22 100Q92 106 153 78" stroke="#fff6cd" stroke-width="3" stroke-dasharray="7 10" fill="none"/>
      <g transform="translate(103 10) scale(.69)">${basket}</g>
      <g transform="rotate(-6 68 72)">
        <path d="M17 76Q17 59 29 58L38 38Q43 26 60 26H77Q89 26 97 42L105 58Q122 61 122 79V87Q122 94 114 94H25Q17 94 17 86Z" fill="#e92a48" stroke="#922642" stroke-width="4"/>
        <path d="M21 76Q21 63 32 61H100Q118 63 118 78V83H21Z" fill="#ff6058"/>
        <path d="M36 59L44 39Q47 32 58 32H78Q87 32 93 45L99 59Z" fill="#95ecff" stroke="#993551" stroke-width="3.5"/>
        <path d="M45 54L52 38H62L53 54Z" fill="#e6ffff"/>
        <path d="M65 34V57" stroke="#c33246" stroke-width="5"/>
        <g fill="#273656" stroke="#273656">
          <g class="toy-eyes"><ellipse cx="60" cy="72" rx="3" ry="4.6"/><ellipse cx="85" cy="72" rx="3" ry="4.6"/></g>
          <path d="M68 76Q73 84 78 76" stroke-width="3" fill="none"/>
        </g>
        <circle cx="111" cy="73" r="6" fill="#fff6b7" stroke="#ffb42c" stroke-width="2.5"/>
        ${[40,99].map(x=>`<circle cx="${x}" cy="92" r="14" fill="#343453"/><circle cx="${x}" cy="92" r="7" fill="#cae4fc" stroke="#7587aa" stroke-width="3"/>`).join('')}
      </g>
      <path d="M23 16Q24 26 33 27Q24 28 23 38Q22 28 13 27Q22 26 23 16" fill="#ffdb47" stroke="#e89b24" stroke-width="2"/>
    </g>`;
  }
  return {road,car,scene,toy,river,bridge,mountain,tunnel,light};
})();
