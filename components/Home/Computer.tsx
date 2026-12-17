'use client';

import { useState } from 'react';
import type { Lang } from '@/lib/i18n';
import styles from './HomePage.module.css';

const ink = '#191916';
const blue = '#234ffe';
const shell = '#fffdf3';
const shade = '#d5d2c6';

export function Computer({ lang }: { lang: Lang }) {
  const [face, setFace] = useState(0);
  const label =
    lang === 'en' ? 'Change the computer’s expression' : 'Mudar a expressão do computador';
  return (
    <button
      type="button"
      className={styles.computer}
      title={label}
      aria-label={label}
      onClick={() => setFace((face + 1) % 3)}
    >
      <svg
        viewBox="0 0 570 475"
        aria-hidden="true"
        fill={shell}
        stroke={ink}
        strokeWidth="4.3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <defs>
          <pattern
            id="dots"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(30)"
          >
            <circle cx="2" cy="2" r="1.15" fill={ink} stroke="none" />
          </pattern>
          <pattern
            id="shade"
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(30)"
          >
            <rect width="5" height="5" fill={shade} stroke="none" />
            <circle cx="2" cy="2" r="1" fill={ink} stroke="none" />
          </pattern>
          <pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 0H4" stroke="white" opacity=".17" strokeWidth="1.4" />
          </pattern>
          <path id="spark" d="M0 -27 Q3 -4 21 0 Q3 3 0 27 Q-3 3 -21 0 Q-3 -4 0 -27Z" />
          <path
            id="glass"
            d="M23 2Q89 -2 157 3Q178 5 179 24Q182 69 178 109Q176 126 158 128Q90 134 21 128Q3 126 2 109Q-2 64 2 21Q4 4 23 2Z"
          />
        </defs>
        <g fill={blue} stroke={blue} strokeWidth="2.5">
          <use href="#spark" transform="translate(89 154) scale(1.15)" />
          <use href="#spark" transform="translate(58 192) scale(.48)" />
          <use href="#spark" transform="translate(486 225) scale(.83)" />
          <use href="#spark" transform="translate(517 195) scale(.43)" />
          <path d="M442 28l18 -23M465 48l32 -13M418 21l3 -16" fill="none" strokeWidth="5" />
        </g>
        <path fill="url(#dots)" stroke="none" d="M54 378L270 289L549 345L472 408L280 456Z" />
        <path d="M143 322L356 290L461 321L339 375L146 350Z" fill={ink} />
        <g fill="none" strokeWidth="5">
          <path d="M414 284C512 267 556 338 498 343S471 296 535 323S550 404 483 394" />
          <path d="M168 298C34 267 50 354 110 335S105 283 65 316S51 381 114 380" />
        </g>
        {/* Case and recessed base */}
        <path d="M148 301L442 267V316Q442 325 431 328L341 365L149 341Z" fill="url(#shade)" />
        <path d="M149 302L352 325L348 361Q347 367 337 366L152 344Q146 343 146 337Z" />
        <path d="M148 322L347 345L345 354L147 331Z" fill={ink} strokeWidth="2" />
        <path
          d="M149 66L245 36Q253 33 267 34L428 48Q447 49 448 69L454 295Q454 309 441 314L350 350L150 318Z"
          fill="url(#shade)"
        />
        <path d="M141 67L246 35Q253 33 268 34L428 48Q436 49 440 53L343 88Z" />
        <path d="M367 81Q382 80 382 100L387 335" fill="none" strokeWidth="2.5" />
        <path d="M389 81L426 68L426 77L389 90Z" fill={ink} strokeWidth="2" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${398 + i * 5.6} ${273 - i * 2.1}l1 39`} strokeWidth="3.6" />
        ))}
        <g transform="matrix(1 .106 0 1 130 63)">
          <rect x="0" y="0" width="236" height="264" rx="17" />
          <path d="M8 17Q9 8 20 8H216M8 26V239" stroke="white" fill="none" />
          <rect
            x="17"
            y="20"
            width="202"
            height="157"
            rx="19"
            fill="url(#shade)"
            strokeWidth="3.3"
          />
          <path d="M19 163L36 146H201L216 164Q214 175 201 176H36Q22 175 19 163Z" strokeWidth="2" />
          <g transform="translate(28 33)">
            <use href="#glass" fill={blue} strokeWidth="6" />
            <use href="#glass" fill="url(#scan)" strokeWidth="2" />
            <path
              d="M11 44L12 26Q13 13 26 12L47 11"
              fill="none"
              stroke="#fff"
              opacity=".55"
              strokeWidth="3"
            />
            <g fill={shell} stroke="none">
              {face === 0 && (
                <>
                  <path className={styles.eyes} d="M59 35h12v28H59zM109 35h12v28h-12z" />
                  <path d="M45 77h10v10h10v7h50v-7h10V77h10v12h-8v8h-10v7H63v-7H53v-8h-8Z" />
                </>
              )}
              {face === 1 && (
                <path
                  d="M49 36h32v11h18V36h32v11h11v32h-11v11h-11v10h-11v10H98v10H82v-10H71v-10H60V90H49V79H38V47h11Z"
                  transform="translate(14 -1) scale(.84)"
                />
              )}
              {face === 2 && (
                <path
                  d="M43 37l31 27-31 27M90 94h45"
                  fill="none"
                  stroke={shell}
                  strokeWidth="11"
                  strokeLinecap="square"
                />
              )}
            </g>
          </g>
          <rect x="22" y="208" width="26" height="26" rx="4" fill={blue} strokeWidth="2.8" />
          <path
            d="M35 213v16M27 221h16M29 215l12 12m0-12l-12 12"
            stroke="white"
            strokeWidth="2.4"
          />
          <rect x="115" y="207" width="99" height="7" rx="3" fill={ink} strokeWidth="2" />
          <rect x="196" y="223" width="16" height="5" rx="2" fill={shade} strokeWidth="2" />
          <path d="M3 247H233" strokeWidth="2" />
        </g>
        {/* Keyboard */}
        <g transform="matrix(1 .13 -.93 .62 137 354)">
          <rect x="0" y="12" width="248" height="88" rx="7" fill="url(#shade)" />
          <rect width="248" height="87" rx="7" />
          <rect x="10" y="9" width="228" height="67" rx="4" fill={ink} />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(12 ${8 + row * 16})`} strokeWidth="2.2">
              {Array.from({ length: 14 }, (_, i) =>
                row === 3 && i >= 3 && i < 10 ? null : (
                  <rect
                    key={i}
                    x={16 * i}
                    width={row === 3 && i === 2 ? 126 : 14.5}
                    height="13"
                    rx="2"
                    fill={i === 13 && row === 2 ? blue : shell}
                  />
                )
              )}
            </g>
          ))}
        </g>
        <path
          d="M380 401L418 382Q444 370 470 386Q486 399 472 409L431 430Q410 439 385 427Q362 415 380 401Z"
          fill="url(#shade)"
        />
        <path
          d="M375 405L412 384Q436 369 463 382Q474 388 464 396L429 416Q402 430 375 412Z"
          strokeWidth="3"
        />
        <path d="M411 385Q435 381 453 401M435 388L451 380" fill="none" strokeWidth="3" />
      </svg>
    </button>
  );
}
