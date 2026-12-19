import type { Figura } from '../logica/ronda'

export function FiguraSvg({ figura }: { figura: Figura }) {
  const circulo = figura === 'circulo'
  return <svg aria-hidden="true" viewBox="0 0 120 120" className="forma">
    {circulo ? <>
      <circle cx="60" cy="62" r="55" fill="#de3e5d"/>
      <circle cx="60" cy="58" r="54" fill="#ff6479"/>
      <path d="M21 40Q27 25 44 20" fill="none" stroke="#ffb0b5" strokeWidth="7" strokeLinecap="round"/>
    </> : <>
      <path d="M49 15Q60 -4 71 15L116 94Q124 113 104 114H16Q-4 113 4 94Z" fill="#5446ba"/>
      <path d="M49 12Q60 -6 71 12L115 90Q123 106 103 107H17Q-3 106 5 90Z" fill="#8873fa"/>
      <path d="M36 49 52 22" stroke="#c8beff" strokeWidth="7" strokeLinecap="round"/>
    </>}
    <g transform={circulo ? undefined : 'translate(8 19) scale(.87)'}>
      <g fill="#302441">
        <ellipse cx="38" cy="57" rx="5" ry="7"/><ellipse cx="82" cy="57" rx="5" ry="7"/>
      </g>
      <g fill={circulo ? '#ef385e' : '#6551dc'}>
        <ellipse cx="26" cy="70" rx="9" ry="5"/><ellipse cx="94" cy="70" rx="9" ry="5"/>
      </g>
      <path d="M51 67C54 77 66 77 69 67" fill="none" stroke="#302441" strokeWidth="4" strokeLinecap="round"/>
    </g>
  </svg>
}

function Estrella({ x, y, escala, giro = 0 }: { x: number, y: number, escala: number, giro?: number }) {
  return <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${escala})`}>
    <path fill="#ffb223" d="M-5-25Q0-35 5-25L12-12L27-10Q37-8 29 1L18 12L20 26Q21 35 12 31L0 24L-13 31Q-22 35-20 24L-18 11L-29 0Q-36-9-26-10L-12-12Z"/>
    <path fill="#ffdc45" d="M-5-27Q0-37 5-27L12-14L27-12Q36-10 28-2L16 8L19 21Q20 30 12 26L0 20L-13 26Q-21 30-19 20L-16 8L-28-3Q-35-11-25-12L-12-14Z"/>
    <path d="m-5-14 4-9" stroke="#fff5ac" strokeLinecap="round" strokeWidth="5"/>
  </g>
}

// Las dos mitades simétricas de la cara comparten los mismos trazos.
function Rasgos() {
  return <>
    <path d="M-166 1Q-134 0-120 17Q-133 21-168 15M-167 29Q-141 28-132 37Q-140 44-163 44" fill="#e66923"/>
    <path d="M-94 -29Q-83 -41-70 -36" stroke="#a04c25" strokeWidth="7" strokeLinecap="round" fill="none"/>
    <ellipse cx="-76" cy="11" rx="25" ry="31" fill="#462330"/>
    <ellipse cx="-76" cy="6" rx="24" ry="27" fill="#322133"/>
    <circle cx="-82" cy="0" r="9" fill="white"/>
    <circle cx="-68" cy="20" r="4.6" fill="#ffe8d7"/>
    <ellipse cx="-111" cy="50" rx="26" ry="13" fill="#ff8170"/>
    <g fill="none" strokeLinecap="round">
      <path d="M-117 49l4-5m6 8 5-6" stroke="#ffb09a" strokeWidth="4"/>
      <path d="M-141 44Q-169 39-193 42M-139 59Q-165 60-183 69" stroke="#824329" strokeWidth="5"/>
    </g>
  </>
}

export function Gato() {
  return <g transform="translate(289 161)">
    <path fill="#ed7e28" d="M-154-18Q-188-163-143-143Q-82-132-36-81L55-71Q135-156 158-135Q179-121 155-14Z"/>
    <path fill="#ffac43" d="M-153-14Q-182-154-143-141Q-95-129-36-78L55-68Q134-153 156-131Q175-119 154-14Z"/>
    <path fill="#ff8066" d="M-137-26Q-154-129-133-114Q-108-107-72-70ZM89-65Q148-130 148-105L137-23Z"/>
    <path fill="#ffb3a1" d="M-129-31Q-143-102-130-95L-85-58ZM111-59Q146-108 137-76L129-25Z"/>
    <path fill="url(#pelaje)" d="M-162-8Q-150-76-68-96L-16-104Q-36-120-25-123Q-9-125 9-112Q22-141 32-134Q42-126 31-110Q68-124 68-113Q68-106 53-99Q154-75 164-8Q171 16 161 24L171 20Q177 21 166 42Q166 102 53 115H-41Q-149 100-165 52L-175 27Q-178 19-163 24Q-170 11-162-8Z"/>
    <path fill="#ef7a23" d="M-62-97Q-48-101-35-102L-40-71Q-45-60-50-70ZM-17-103Q-2-106 16-105L5-53Q0-44-6-54ZM35-103 65-96 48-70Q41-60 37-73Z"/>
    <path fill="#fff1d0" d="M-153 72Q-117 73-88 57Q-67 46-44 36Q-13 15 0 24Q21 14 51 39Q108 74 150 70Q125 120 1 124Q-124 118-153 72Z"/>
    <Rasgos/><g transform="scale(-1 1)"><Rasgos/></g>
    <path d="M-25 57Q-21 98 0 96Q23 97 25 56L0 52Z" fill="#592435"/>
    <path d="M-15 82Q-1 69 15 82Q2 103-15 82" fill="#ff8290"/>
    <g fill="#fff6df" stroke="#5b2d2d" strokeWidth="5" strokeLinecap="round">
      <path d="M-42 47C-39 68-6 69 0 45C7 68 38 69 42 47"/>
      <path d="M0 39V48"/>
    </g>
    <path d="M-11 30Q0 27 11 30Q17 33 11 39L4 45Q0 48-5 44L-13 37Q-17 33-11 30" fill="#693130"/>
  </g>
}

function Pata() {
  return <g transform="translate(86 316) rotate(12)">
    <path fill="#e98938" d="M-11 5Q-8-33 25-30Q42-31 45-19Q68-20 68 2Q76 26 55 33Q43 45 29 38Q-9 39-11 5"/>
    <path fill="#fff3d7" d="M-11-2Q-8-37 25-34Q40-37 45-23Q68-24 68 -3Q75 20 55 27Q43 39 29 32Q-9 33-11-2"/>
    <path fill="none" d="M45-23q-8 1-12 6M62 4q-11-4-20 1" stroke="#e8b580" strokeWidth="4" strokeLinecap="round"/>
  </g>
}

export function ParejaIlustrada() {
  return <svg viewBox="0 0 580 485" role="img" aria-label="Dos círculos iguales forman una pareja" className="ejemplo">
    <defs>
      <linearGradient id="pelaje" x2="0" y2="1">
        <stop stopColor="#ffb646"/><stop offset="1" stopColor="#ff902c"/>
      </linearGradient>
      <linearGradient id="papel" x2=".35" y2="1">
        <stop stopColor="#fff"/><stop offset="1" stopColor="#fffaf0"/>
      </linearGradient>
    </defs>
    <ellipse cx="289" cy="450" rx="207" ry="19" fill="#238f84" opacity=".15"/>
    <path d="M171 402C-14 419 114 284 46 277C-11 270-43 523 209 416" fill="#ff982a"/>
    <path d="M19 297Q40 283 71 305L72 326Q40 303 12 317ZM8 346Q38 330 70 344L70 364Q29 351 8 367Z" fill="#e97323"/>
    <path d="M67 287Q45 259 21 293Q45 284 70 302" fill="#fff0c2"/>
    <path d="M75 319Q88 229 188 211L368 210Q495 226 504 307L476 375H113Z" fill="#f68c24"/>
    <Gato/>
    <Estrella x={62} y={159} escala={.79} giro={-18}/>
    <Estrella x={508} y={84} escala={.85} giro={17}/>
    <Estrella x={548} y={331} escala={.6} giro={18}/>
    <g fill="none" strokeWidth="8" strokeLinecap="round">
      <path d="m88 73-16-12M101 54l-8-22" stroke="#ffb327"/>
      <path d="m501 197 25-22m-13 47 32-7" stroke="#13bca8"/>
    </g>
    {[-1, 1].map(lado => <g key={lado} transform={`translate(${289 + lado * 92} 337) rotate(${lado * 10})`}>
      <g className={lado < 0 ? 'muestra izquierda' : 'muestra derecha'}>
        <rect x="-97" y="-97" width="194" height="213" rx="28" fill="#86b6bc"/>
        <rect x="-97" y="-103" width="194" height="214" rx="28" fill="#d1e4e6"/>
        <rect x="-97" y="-106" width="194" height="210" rx="28" fill="url(#papel)" stroke="white" strokeWidth="4"/>
        <rect x="-86" y="-95" width="172" height="188" rx="20" stroke="#e3e8e6" strokeWidth="2.5" strokeDasharray="6 7" fill="none"/>
        <g transform="translate(-67 -69) scale(1.12)"><svg width="120" height="120"><FiguraSvg figura="circulo"/></svg></g>
      </g>
    </g>)}
    <Pata/><g transform="translate(580 0) scale(-1 1)"><Pata/></g>
    <g transform="translate(289 420)">
      <g className="acierto">
        <circle cy="6" r="39" fill="#218679" opacity=".28"/>
        <circle r="38" fill="#11b48b" stroke="white" strokeWidth="7"/>
        <path d="m-16 0 11 11 21-23" fill="none" stroke="white" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    </g>
  </svg>
}
