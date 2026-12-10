// Vector enamel faces, sized in a 100 × 112 tile coordinate system.
const green='#007347', red='#cc1021', blue='#392581';
function circle(x,y,r,color) {
  return `<g transform="translate(${x} ${y}) scale(${r/20})">
    <circle r="20" fill="${color}"/><circle r="15" fill="none" stroke="#fff5cb" stroke-width="2"/>
    <circle r="9.5" fill="none" stroke="#fff5cb" stroke-width="3.5" stroke-dasharray="3 3"/>
    <circle r="4" fill="#fff7ce"/><path d="M-15-8 Q-9-18 3-17" fill="none" stroke="white" opacity=".4" stroke-width="2"/>
  </g>`;
}
function bamboo(x,y,s=1,color=green) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${color}">
    <path d="M-8-16Q-11-23-3-22H3Q11-23 8-16L6-5Q12 0 6 5L8 16Q11 22 3 22H-3Q-11 22-8 16L-6 5Q-12 0-6-5Z"/>
    <path d="M-3-16L-3-6M-3 6V16M-6 0H6" stroke="#d6f78a" stroke-width="2.7" stroke-linecap="round"/>
  </g>`;
}
const faces={
  發:`<g fill="${green}">
    <path d="M8 19L36 12 44 18 35 31 50 40 44 48 29 36C23 42 14 47 1 48L19 32 9 27 12 22 25 26 29 20 14 23ZM45 12L51 8 63 21 73 10 80 17 68 25 74 30 88 19 94 27 81 34 99 41 88 49Q68 45 45 12Z"/>
    <path d="M15 49L41 43 48 48 41 67 24 69 22 75 43 70 49 75Q43 103 31 107L18 96 31 96 36 81 12 86 9 79 14 60 23 63 34 60 36 54 18 57ZM56 47L75 43 83 47 80 59 93 56 95 63 80 67Q68 69 70 62L72 52 65 54Q64 66 49 71Q57 60 56 47Z"/>
    <path d="M50 73L79 67 87 72 73 89 99 96 88 106 65 95Q53 103 41 105L58 89 51 81 57 78 66 84 71 77 53 80Z"/>
  </g>`,
  中:`<path fill="${red}" fill-rule="evenodd" d="M6 26L18 29 43 27 40 9Q50 3 59 10L57 26 81 23 94 30 87 68 77 73 75 66 56 68 55 98 50 108 44 100 43 69 24 71 21 77 14 74ZM23 38L25 61 43 59 43 36ZM57 35V58L75 56 78 33Z"/>`,
  白:`<g fill="none" stroke="${blue}"><rect x="18" y="12" width="64" height="88" rx="4" stroke-width="10"/><path d="M26 20H74V92H26Z" stroke-width="3"/>
    <path stroke="#c5caff" stroke-width="2.4" stroke-dasharray="8 4" d="M18 12H82V100H18Z"/></g>`,
  八萬:`<path fill="${blue}" d="M30 15L44 21Q32 44 11 47Q27 30 30 15ZM48 8L60 7Q64 24 91 40L76 45Q58 33 48 8Z"/>
    <path fill="${red}" fill-rule="evenodd" d="M12 51H31L29 45 41 46 42 51H58L60 44H72L69 51 87 49 89 56 66 57 65 61H56L57 57H43L44 61H34L33 57 13 59ZM22 63L78 60 76 82 56 83V86L85 84 84 104 72 109 65 103 73 102 74 90 56 91V96L62 95 60 92 66 92 71 101 61 101 27 105 25 98 45 97 45 92 24 94 22 107 12 106 13 88 45 87V83L24 85ZM34 68V71H45V68ZM56 67V70H67V67ZM34 76V79H45V76ZM56 75V78H67V75Z"/>`,
  五筒:circle(24,26,19,blue)+circle(76,26,19,green)+circle(50,56,19,red)+circle(24,86,19,green)+circle(76,86,19,blue),
  三筒:circle(24,25,19,green)+circle(50,56,19,red)+circle(76,87,19,blue),
  二筒:circle(50,30,23,blue)+circle(50,82,23,green),
  二索:bamboo(50,30,1.06)+bamboo(50,82,1.06),
  五索:bamboo(24,30)+bamboo(76,30)+bamboo(50,56,1.05,red)+bamboo(24,82)+bamboo(76,82)
};
export function face(tile) {
  const {name,gold}=tile;
  const special=name==='胡'||name==='百搭';
  return `<div class="m-tile${gold?' m-gold':''}${special?name==='胡'?' m-scatter':' m-wild':''}" role="img" aria-label="${gold?'金色':''}${name==='胡'?'胡字夺宝':name}">
    ${special?'':`<svg viewBox="0 0 100 112" aria-hidden="true">${faces[name]}</svg>`}
  </div>`;
}

const icons={
  back:'<path d="M15 4l-8 8 8 8"/>',
  mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m-6 0 6-6"/>',
  sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  plus:'<path d="M4 12h16M12 4v16"/>',
  minus:'<path d="M4 12h16"/>',
  fast:'<path fill="currentColor" stroke="none" d="M13 1 3 14h7L8 23l13-14h-8l4-8z"/>',
  auto:'<path d="M5 6a9 9 0 1 1-2 8M5 2v5h5"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
  stop:'<rect fill="currentColor" x="6" y="6" width="12" height="12" rx="2"/>',
  spin:'<g fill="currentColor" stroke="none"><path id="m-rotor" d="M1.1 12.6C.7 2.4 13-2.5 20 4.6L22.4 2l.1 8.9-8.9-.3 3.4-3.2C12 2.2 3.8 6 1.1 12.6Z"/><use href="#m-rotor" transform="rotate(180 12 12)"/></g>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>'
};
export const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icons[k]}</svg>`;
