// Ilustrações em SVG puro (sem imagens externas).

export function Clouds() {
  const cloud = (
    <>
      <circle cx="30" cy="32" r="20" />
      <circle cx="56" cy="24" r="25" />
      <circle cx="84" cy="32" r="19" />
      <rect x="10" y="32" width="94" height="21" rx="10.5" />
    </>
  )
  return (
    <>
      <svg className="cloud a" viewBox="0 0 110 55" aria-hidden="true">
        {cloud}
      </svg>
      <svg className="cloud b" viewBox="0 0 110 55" aria-hidden="true">
        {cloud}
      </svg>
    </>
  )
}

export function Hills() {
  return (
    <svg className="hills" viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 52 Q80 8 160 40 T320 30 T400 46 V90H0Z" fill="#6E9C84" opacity=".28" />
      <path d="M0 66 Q100 32 200 60 T400 54 V90H0Z" fill="#6E9C84" opacity=".4" />
    </svg>
  )
}

export function HeroCat() {
  return (
    <svg
      className="mascot"
      viewBox="0 0 220 205"
      role="img"
      aria-label="Um gatinho fofinho sentado numa cestinha"
    >
      <ellipse cx="110" cy="168" rx="88" ry="24" fill="#A57445" />
      <path
        d="M152 156 Q196 150 188 112 Q184 98 172 104"
        stroke="#E9A65E"
        strokeWidth="15"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M186 124 L192 120 M182 112 L189 109"
        stroke="#C9822F"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <ellipse cx="110" cy="140" rx="50" ry="42" fill="#E9A65E" />
      <ellipse cx="110" cy="150" rx="30" ry="26" fill="#FFF3E0" />
      <path
        d="M62 134 L72 138 M60 146 L71 148 M158 134 L148 138 M160 146 L149 148"
        stroke="#C9822F"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M72 66 L80 24 L110 52Z" fill="#E9A65E" />
      <path d="M148 66 L140 24 L110 52Z" fill="#E9A65E" />
      <path d="M79 58 L84 36 L100 52Z" fill="#F2A7A0" />
      <path d="M141 58 L136 36 L120 52Z" fill="#F2A7A0" />
      <ellipse cx="110" cy="90" rx="48" ry="41" fill="#E9A65E" />
      <path
        d="M110 52 L110 65 M97 54 L100 66 M123 54 L120 66"
        stroke="#C9822F"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <ellipse cx="110" cy="104" rx="19" ry="14" fill="#FFF3E0" />
      <circle cx="78" cy="104" r="8" fill="#F2A7A0" opacity=".5" />
      <circle cx="142" cy="104" r="8" fill="#F2A7A0" opacity=".5" />
      <g className="eye">
        <circle cx="90" cy="88" r="8.5" fill="#2B2118" />
        <circle cx="93" cy="85" r="2.8" fill="#fff" />
      </g>
      <g className="eye">
        <circle cx="130" cy="88" r="8.5" fill="#2B2118" />
        <circle cx="133" cy="85" r="2.8" fill="#fff" />
      </g>
      <path d="M104 97 Q110 93.5 116 97 Q113 104 110 104 Q107 104 104 97Z" fill="#E48B8B" />
      <path
        d="M110 104 Q106 111 100 108 M110 104 Q114 111 120 108"
        stroke="#8A5A2B"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M90 102 L62 97 M90 107 L62 111 M130 102 L158 97 M130 107 L158 111"
        stroke="#8A5A2B"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity=".55"
      />
      <ellipse cx="88" cy="162" rx="12" ry="8" fill="#FFF3E0" />
      <ellipse cx="132" cy="162" rx="12" ry="8" fill="#FFF3E0" />
      <path d="M22 152 Q110 182 198 152 L206 172 Q110 208 14 172Z" fill="#B98A56" />
      <path
        d="M30 160 Q62 176 94 174 M122 176 Q162 176 192 160 M52 184 Q110 197 168 184"
        stroke="#8A6235"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

export function EggSvg() {
  return (
    <svg viewBox="0 0 160 190" aria-hidden="true">
      <defs>
        <path
          id="eggShape"
          d="M80 18 C122 18 144 68 144 110 C144 148 116 172 80 172 C44 172 16 148 16 110 C16 68 38 18 80 18Z"
        />
        <clipPath id="clipTop">
          <path d="M0 0H160V104L140 112L120 98L100 112L80 98L60 112L40 98L20 112L0 104Z" />
        </clipPath>
        <clipPath id="clipBot">
          <path d="M0 104L20 112L40 98L60 112L80 98L100 112L120 98L140 112L160 104V190H0Z" />
        </clipPath>
      </defs>
      <ellipse cx="80" cy="176" rx="54" ry="8" fill="rgba(36,63,58,.16)" />

      {/* gatinho que choca */}
      <g id="chick">
        <path d="M54 76 L56 44 L78 64Z" fill="#E9A65E" />
        <path d="M106 76 L104 44 L82 64Z" fill="#E9A65E" />
        <path d="M58 68 L60 52 L72 64Z" fill="#F2A7A0" />
        <path d="M102 68 L100 52 L88 64Z" fill="#F2A7A0" />
        <ellipse cx="80" cy="90" rx="34" ry="29" fill="#E9A65E" />
        <path
          d="M80 62 L80 71 M70 64 L72 72 M90 64 L88 72"
          stroke="#C9822F"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <ellipse cx="80" cy="100" rx="13" ry="10" fill="#FFF3E0" />
        <circle cx="56" cy="98" r="6" fill="#F2A7A0" opacity=".5" />
        <circle cx="104" cy="98" r="6" fill="#F2A7A0" opacity=".5" />
        <circle cx="67" cy="88" r="5.5" fill="#2B2118" />
        <circle cx="69" cy="86" r="1.8" fill="#fff" />
        <circle cx="93" cy="88" r="5.5" fill="#2B2118" />
        <circle cx="95" cy="86" r="1.8" fill="#fff" />
        <path d="M76 95 Q80 92.5 84 95 Q82 100 80 100 Q78 100 76 95Z" fill="#E48B8B" />
        <path
          d="M80 100 Q77 105 73 103 M80 100 Q83 105 87 103"
          stroke="#8A5A2B"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
        />
      </g>

      <g id="eggBot" clipPath="url(#clipBot)">
        <use href="#eggShape" fill="#F6EBD3" stroke="#B89A6A" strokeWidth="2" />
        <circle cx="50" cy="124" r="7" fill="#E6D3A8" />
        <circle cx="108" cy="134" r="5" fill="#E6D3A8" />
        <circle cx="84" cy="150" r="4" fill="#E6D3A8" />
      </g>

      <g id="eggTop" clipPath="url(#clipTop)">
        <use href="#eggShape" fill="#F6EBD3" stroke="#B89A6A" strokeWidth="2" />
        <circle cx="60" cy="70" r="6" fill="#E6D3A8" />
        <circle cx="106" cy="88" r="8" fill="#E6D3A8" />
        <circle cx="90" cy="48" r="4" fill="#E6D3A8" />
        <g fill="none" stroke="#8A6B3E" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path className="crack c1" d="M78 22 L70 44 L82 58 L72 80" />
          <path className="crack c2" d="M114 52 L102 68 L114 82 L104 100" />
          <path className="crack c3" d="M26 82 L44 94 L38 106 L56 112" />
        </g>
      </g>
    </svg>
  )
}
