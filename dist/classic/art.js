'use strict';
// Keep the original yellow Bimo and garden palette in the classic adventures.
const classicIcon = (() => {
  const leaves = '<path fill="#398257" d="M29 54C29 32 35 19 58 14Q62 42 35 41V56z"/><path fill="#72b84f" d="M31 44Q3 44 5 18Q31 19 31 44"/>';
  const star = '<path fill="#ffce42" stroke="#e69a23" stroke-width="3" stroke-linejoin="round" d="m32 4 9 18 20 3-14 14 3 20-18-9-18 9 3-20L3 25l20-3z"/>';
  const smile = '<g fill="#423e37"><ellipse cx="24" cy="31" rx="2.6" ry="3.5"/><ellipse cx="40" cy="31" rx="2.6" ry="3.5"/></g><path d="M28 36q4 6 8 0" fill="none" stroke="#573b2e" stroke-width="2.6" stroke-linecap="round"/>';
  const flower = Array.from({length:6},(_,i)=>`<ellipse cx="32" cy="14" rx="10" ry="13" transform="rotate(${i*60} 32 32)"/>`).join('');
  const art = {
    bimo: `<path stroke="#b07a30" stroke-width="4" d="M32 7v13"/><circle fill="#ff8857" cx="32" cy="7" r="5"/>
      <rect x="1" y="29" width="62" height="17" rx="6" fill="#dd8432"/><rect x="6" y="17" width="52" height="44" rx="14" fill="#b77a30"/>
      <rect x="6" y="14" width="52" height="43" rx="14" fill="#ffcf59" stroke="#db9639" stroke-width="2"/>
      <path stroke="#ffeda8" d="M13 24q2-5 8-5h7" stroke-width="4" stroke-linecap="round" fill="none"/>
      <rect x="11" y="24" width="42" height="26" rx="10" fill="#29524e"/>
      <g fill="#e4ffce"><ellipse cx="22" cy="35" rx="3" ry="5"/><ellipse cx="42" cy="35" rx="3" ry="5"/></g>
      <path stroke="#c5f1ca" d="M28 41q4 5 8 0" fill="none" stroke-width="2.7" stroke-linecap="round"/>`,
    seed: leaves+'<path d="M8 59q24-18 48 0" fill="#af7241"/>',
    tree: '<rect x="27" y="30" width="10" height="33" rx="3" fill="#995432"/><path fill="#3f9156" d="M30 45C1 52-4 24 13 17Q17 1 34 2Q48 4 51 17C70 28 58 53 30 45"/><path fill="#77bc57" d="M7 35Q0 22 14 17Q24-10 48 9Q55 17 47 25Q28 23 27 34Q15 41 7 35"/><circle cx="24" cy="14" r="5" fill="#a8d970"/>',
    pine: '<rect x="27" y="39" width="10" height="24" rx="3" fill="#995432"/><path fill="#287761" d="m32 9 29 44H3z"/><path fill="#3c9969" d="M32 5 55 39H9Z"/><path fill="#81bc68" d="m32 1 16 24H16z"/>',
    wrench: '<path d="M57 20Q59 38 39 36L19 57C9 66-3 52 6 44l21-20C23 7 39-1 49 6L36 18l9 9Z" fill="#6792ac" stroke="#365875" stroke-width="3" stroke-linejoin="round"/><circle cx="13" cy="50" r="4" fill="#fff4cd"/>',
    flower: `<g fill="#fffefa" stroke="#f3c76d" stroke-width="2">${flower}</g><circle cx="32" cy="32" r="15" fill="#ffca48"/>${smile}`,
    lake: '<path fill="#4982c6" d="M2 50Q18 50 21 23C26-6 57 0 61 25Q49 13 42 26T61 48Q38 70 2 50"/><path fill="#59c7e7" d="M3 51C32 42 13 5 51 8Q34 13 36 31T61 48Q40 70 3 51"/><path stroke="#fff" stroke-width="4" d="M23 49q9 2 14-5m6-7 4 3" fill="none" stroke-linecap="round"/>',
    star: star+smile,
    rocket: '<g transform="rotate(38 32 32)"><path fill="#ffad29" d="M24 40Q20 52 32 62Q44 52 40 40"/><path fill="#e85550" d="M24 27Q10 29 10 50L32 40 54 50Q54 29 40 27"/><path fill="#fffff4" stroke="#497691" stroke-width="2" d="M23 46Q15 16 32 2Q49 16 41 46Z"/><path fill="#e85550" d="M22 16Q25 6 32 2Q39 6 42 16Z"/><circle cx="32" cy="28" r="6" fill="#43bbe5" stroke="#477498" stroke-width="3"/></g>',
    tent: '<path fill="#378260" d="M45 1 63 43H28Z"/><path fill="#6ab962" d="M46 8 61 30H31Z"/><path fill="#ffeea0" d="M2 55 24 14h17l21 41Z"/><path fill="#eb8143" d="M2 55 24 14l21 41Z"/><path fill="#67493d" d="M14 55 24 32l11 23Z"/><path stroke="#41856a" stroke-linecap="round" d="M4 57h56" stroke-width="5"/>',
    grass: '<path fill="#76ab58" d="M8 54Q13 42 4 28Q18 30 22 41Q26 17 41 12Q33 25 35 42Q44 28 60 28Q47 39 47 54Z"/><path fill="#499555" d="M16 54Q20 43 12 35Q25 39 26 48L33 29 34 50Q44 39 52 38Q43 45 43 54Z"/>',
    flag: '<ellipse cx="24" cy="58" rx="20" ry="4" fill="#553f342b"/><path fill="#e44742" d="M18 9Q34 2 45 10L60 8 55 32Q43 36 32 30T18 34Z"/><path d="M17 9V56" stroke="#744838" stroke-linecap="round" stroke-width="5"/><circle cx="17" cy="8" r="6" fill="#f4ac35"/>',
    sun: '<g stroke="#e69a23" stroke-linecap="round" stroke-width="5"><path d="M32 3v6m0 46v6M3 32h6m46 0h6M12 12l4 4m32 32 4 4M12 52l4-4m32-32 4-4"/><circle cx="32" cy="32" r="17" fill="#ffda64" stroke-width="3"/></g>'+smile,
    spark: '<path fill="#f6b731" d="M24 2Q27 30 47 33Q26 37 24 62Q20 36 1 33Q22 28 24 2M51 1Q53 15 63 16Q53 18 51 30Q49 18 39 16Q49 15 51 1"/>',
    wand: '<path stroke="#724db7" d="m7 56 31-31" stroke-width="11" stroke-linecap="round"/><g transform="translate(19 0) scale(.7)">'+star+'</g>',
    idea: '<path fill="#ffcf3c" stroke="#ba8937" stroke-width="3" d="M23 47Q22 38 16 34A21 21 0 1 1 48 34Q42 38 41 47Z"/><path stroke="#fff" d="M21 22q0-8 9-9" fill="none" stroke-width="5" stroke-linecap="round"/><path d="M23 51h18m-14 8h10" stroke="#527169" stroke-width="6" stroke-linecap="round"/>',
    cup: '<path d="M19 11H4q0 22 20 21m21-21h15q0 22-20 21M32 35v20" fill="none" stroke="#d98924" stroke-width="6"/><path fill="#ffcb39" d="M13 4h38Q53 42 32 42T13 4"/><path stroke="#825741" d="M17 57h30" stroke-width="8" stroke-linecap="round"/><g transform="translate(3 -10) scale(.9)">'+smile+'</g>',
    map: '<path d="M4 12 22 5l20 7 18-7v46l-18 7-20-7-18 7Z" fill="#7cc99f" stroke="#356e51" stroke-width="3"/><path d="M22 6v44l20 7V13Z" fill="#ffe48d"/><path fill="none" stroke="#356e51" stroke-width="4" stroke-dasharray="4 4" d="M10 44q18-21 36-15"/><circle cx="47" cy="28" r="7" fill="#df5544"/>',
    audio: '<path fill="currentColor" d="M4 20h12L33 7v50L16 44H4Z"/><path d="M41 21q10 11 0 22m8-31q20 20 0 40" stroke="currentColor" stroke-linecap="round" fill="none" stroke-width="5"/>',
    mute: '<path fill="currentColor" d="M4 20h12L33 7v50L16 44H4Z"/><path d="m43 24 15 16m0-16L43 40" stroke="currentColor" fill="none" stroke-width="5" stroke-linecap="round"/>'
  };
  return name => `<svg class="classic-art art-${name}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${art[name]}</svg>`;
})();
