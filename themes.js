const svg=body=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' opacity='.35'>${body}</svg>`)}")`;
const LINE="fill='none' stroke-linecap='round' stroke-linejoin='round'";
const pink=art=>({bg:"#ffe3ee",main:"#a8215e",art:svg(art)});
const blue=art=>({bg:"#dcecf7",main:"#17567f",art:svg(art)});
const THEMES={
  balerina:pink(`<g fill='#d6457f'><circle cx='100' cy='38' r='13'/><circle cx='110' cy='27' r='7'/><path d='M92 54h16l-3 40H95z'/><path d='M58 108q42-34 84 0q-42 14-84 0z'/></g><g ${LINE} stroke='#d6457f' stroke-width='7'><path d='M94 60Q65 50 62 18M106 60q29-10 32-42M96 108l-3 45 4 35M108 108l30 22-28 18'/></g>`),
  fluture:pink(`<g fill='#d6457f'><path d='M96 100Q30 20 24 75q4 35 72 25q-70 10-52 55q30 30 52-55zM104 100q66-80 72-25q-4 35-72 25q70 10 52 55q-30 30-52-55z'/><rect x='95' y='65' width='10' height='85' rx='5'/></g><path ${LINE} stroke='#d6457f' stroke-width='4' d='M98 68L82 40M102 68l16-28'/>`),
  floare:pink(`<g fill='#d6457f'><circle cx='100' cy='38' r='24'/><circle cx='134' cy='63' r='24'/><circle cx='121' cy='103' r='24'/><circle cx='79' cy='103' r='24'/><circle cx='66' cy='63' r='24'/></g><circle cx='100' cy='74' r='20' fill='#ffd45c'/><path ${LINE} stroke='#3d8b57' stroke-width='8' d='M100 128v62M100 170q30 0 38-24'/>`),
  pisica:pink(`<path fill='#d6457f' d='M50 90V25l30 25h40l30-25v65q0 45-50 45t-50-45z'/><path fill='#d6457f' d='M70 130q-30 60 30 60t30-60z'/><g fill='#fff'><circle cx='80' cy='80' r='8'/><circle cx='120' cy='80' r='8'/><path d='M92 100h16l-8 9z'/></g>`),
  coroana:pink(`<path fill='#d6457f' d='M30 150L20 60l45 40l35-65l35 65l45-40l-10 90zM30 160h140v18H30z'/><g fill='#ffd45c'><circle cx='20' cy='55' r='10'/><circle cx='100' cy='30' r='10'/><circle cx='180' cy='55' r='10'/></g>`),
  masina:blue(`<path fill='#2b7bb0' d='M12 138v-26l30-6 24-30h62l30 30 30 8v24z'/><path fill='#dcecf7' d='M70 84h26v22H52zM104 84h22l22 22h-44z'/><g fill='#163e5c'><circle cx='54' cy='140' r='18'/><circle cx='150' cy='140' r='18'/></g>`),
  karate:blue(`<circle cx='76' cy='42' r='14' fill='#17567f'/><g ${LINE} stroke='#17567f' stroke-width='12'><path d='M82 66l14 46M96 112l-12 38 4 36M96 112l38-10 48-30M84 74L52 92l-20-14M86 74l34 8 22-20'/></g><path stroke='#111' stroke-width='7' d='M84 105l26-8'/>`),
  minge:blue(`<circle cx='100' cy='110' r='75' fill='#fff' stroke='#17567f' stroke-width='7'/><path fill='#17567f' d='M100 82l27 20-10 32H83l-10-32z'/><path ${LINE} stroke='#17567f' stroke-width='6' d='M100 82V36M127 102l44-15M117 134l27 38M83 134l-27 38M73 102L29 87'/>`),
  racheta:blue(`<path fill='#2b7bb0' d='M100 10q45 40 30 130H70Q55 50 100 10zM70 100l-35 55 37-10zM130 100l35 55-37-10z'/><circle cx='100' cy='70' r='18' fill='#fff'/><path fill='#f08a24' d='M80 148h40l-20 45z'/>`),
  chitara:blue(`<g fill='#2b7bb0'><circle cx='80' cy='145' r='45'/><circle cx='110' cy='105' r='32'/></g><path stroke='#163e5c' stroke-width='14' d='M105 115l60-80'/><path stroke='#163e5c' stroke-width='26' d='M160 42l18-24'/><circle cx='93' cy='128' r='14' fill='#163e5c'/>`)
};
