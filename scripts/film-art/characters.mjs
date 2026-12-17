/**
 * Storybook character parts. Shared proportions: soft rounded forms, warm rim
 * from the left (dusk sun), dark plum outlines-free shading like the sets.
 * Pivot comments are in SVG pixels and must match src/world/film/actors.jsx.
 */
import { svgDoc, linear, radial, blur } from './lib.mjs'

/** Fawn torso + legs, facing left. viewBox 400×360. Neck socket at (126,150). */
export function deerBodySvg() {
  const defs =
    linear('coat', [[0, '#DDA36A'], [0.5, '#B87A4E'], [1, '#86532F']], { x1: 0, y1: 0, x2: 1, y2: 0 }) +
    linear('leg', [[0, '#C68A58'], [1, '#7A4A2C']], { x1: 0, y1: 0, x2: 1, y2: 0 })
  const leg = (x, top, bend) =>
    `<path d="M${x - 9} ${top} C${x - 10} ${top + 50} ${x - 6 + bend} ${top + 90} ${x - 5 + bend} 330 L${x + 5 + bend} 330 C${x + 6 + bend} ${top + 90} ${x + 9} ${top + 50} ${x + 10} ${top}Z" fill="url(#leg)"/><path d="M${x - 6 + bend} 328 h12 l1 10 h-14Z" fill="#3A2420"/>`
  const body = `
<ellipse cx="210" cy="342" rx="130" ry="10" fill="#1E2A24" opacity="0.35"/>
${leg(290, 190, 6)}${leg(150, 200, -2)}
<path d="M276 160 C318 150 336 200 318 236 C306 262 300 290 302 330 L288 330 C284 290 280 262 262 236Z" fill="#8E5A38"/>
${leg(272, 196, 2)}${leg(130, 200, -4)}
<path d="M108 168 C112 122 190 104 262 112 C314 118 336 150 326 190 C318 224 276 236 214 234 C152 232 106 214 108 168Z" fill="url(#coat)"/>
<path d="M120 196 C150 226 240 232 300 214 C280 236 170 240 120 196Z" fill="#F3E2C8" opacity="0.9"/>
<path d="M326 150 C344 132 350 140 344 158 C340 168 330 168 326 160Z" fill="#F7EBDA"/>
<g fill="#FFF4E6" opacity="0.9">
<ellipse cx="190" cy="130" rx="7" ry="4.5"/><ellipse cx="216" cy="124" rx="6" ry="4"/><ellipse cx="244" cy="126" rx="7" ry="4.5"/>
<ellipse cx="270" cy="134" rx="6" ry="4"/><ellipse cx="204" cy="150" rx="5" ry="3.5"/><ellipse cx="232" cy="146" rx="6" ry="4"/>
<ellipse cx="258" cy="152" rx="5" ry="3.5"/><ellipse cx="286" cy="150" rx="5" ry="3.5"/></g>
<path d="M112 160 C120 128 170 112 230 112" stroke="#FFD9A8" stroke-width="4" fill="none" opacity="0.7" stroke-linecap="round"/>`
  return svgDoc(body, { px: 400, vw: 400, vh: 360, defs })
}

/** Fawn head + neck, facing left. viewBox 220×260. Pivot (neck base) at (170,240). */
export function deerHeadSvg() {
  const defs =
    linear('hcoat', [[0, '#E2AA70'], [1, '#9A6038']], { x1: 0, y1: 0, x2: 1, y2: 0.4 }) +
    radial('eye', [[0, '#2A1A18'], [1, '#120A0A']])
  const body = `
<path d="M146 250 C140 200 128 150 100 110 L134 92 C160 140 180 196 196 250Z" fill="url(#hcoat)"/>
<path d="M150 250 C146 210 136 170 118 132" stroke="#F3E2C8" stroke-width="10" fill="none" opacity="0.7" stroke-linecap="round"/>
<path d="M118 70 C150 20 176 14 182 26 C184 44 160 70 132 88Z" fill="#B87A4E"/>
<path d="M128 72 C150 38 168 32 172 38 C170 52 154 68 136 80Z" fill="#F2B8B0"/>
<path d="M92 66 C92 22 108 10 116 18 C122 34 112 62 104 80Z" fill="#A46A42"/>
<path d="M98 64 C100 34 108 24 112 28 C114 40 108 60 104 72Z" fill="#E8A8A2"/>
<path d="M58 84 C62 56 100 48 128 62 C150 74 150 110 124 122 C104 132 84 132 60 128 C36 126 22 116 26 104 C30 94 48 92 58 84Z" fill="url(#hcoat)"/>
<path d="M28 104 C34 120 56 128 84 128 C64 122 44 114 34 100Z" fill="#F3E2C8"/>
<ellipse cx="28" cy="102" rx="9" ry="7" fill="#2A1A18"/>
<ellipse cx="84" cy="88" rx="10" ry="11" fill="url(#eye)"/>
<circle cx="80" cy="84" r="3.6" fill="#FFFFFF"/><circle cx="87" cy="92" r="1.6" fill="#FFFFFF" opacity="0.8"/>
<path d="M72 76 q10 -6 22 -2" stroke="#3A2420" stroke-width="2" fill="none"/>
<path d="M60 84 C70 66 100 58 126 66" stroke="#FFD9A8" stroke-width="3" fill="none" opacity="0.7" stroke-linecap="round"/>`
  return svgDoc(body, { px: 220, vw: 220, vh: 260, defs })
}

/** Cream rabbit sitting, facing right. viewBox 240×220. Pivot at feet (120,206). */
export function rabbitSvg() {
  const defs =
    linear('fur', [[0, '#FFF6EC'], [1, '#C9B8AA']], { x1: 0, y1: 0, x2: 1, y2: 0.3 })
  const body = `
<ellipse cx="122" cy="208" rx="70" ry="8" fill="#1E2A24" opacity="0.35"/>
<path d="M158 44 C150 6 166 -2 174 6 C182 22 176 52 170 72Z" fill="url(#fur)"/>
<path d="M162 44 C158 18 166 12 170 16 C174 28 172 50 168 64Z" fill="#F2B8C2"/>
<path d="M178 52 C182 14 200 8 206 16 C210 34 196 62 186 78Z" fill="#D8C8BA"/>
<path d="M60 170 C52 120 92 92 140 100 C186 108 196 160 180 190 C170 208 90 210 60 170Z" fill="url(#fur)"/>
<circle cx="56" cy="160" r="18" fill="#FFFFFF"/>
<circle cx="174" cy="104" r="36" fill="url(#fur)"/>
<ellipse cx="186" cy="100" rx="6" ry="7" fill="#2A1A20"/><circle cx="184" cy="97" r="2.2" fill="#FFFFFF"/>
<ellipse cx="208" cy="112" rx="5" ry="4" fill="#E88EA0"/>
<path d="M200 120 q6 6 12 0" stroke="#B87A88" stroke-width="1.6" fill="none"/>
<ellipse cx="190" cy="118" rx="8" ry="5" fill="#F4A6B8" opacity="0.45"/>
<path d="M150 196 C160 180 186 182 194 200 C190 208 160 210 150 204Z" fill="#E8DCCF"/>
<path d="M70 150 C80 112 120 98 150 104" stroke="#FFFFFF" stroke-width="5" fill="none" opacity="0.8" stroke-linecap="round"/>`
  return svgDoc(body, { px: 240, vw: 240, vh: 220, defs })
}

/** Bluebird body, facing right. viewBox 160×120. Wing socket at (78,56). */
export function birdBodySvg() {
  const defs = linear('plume', [[0, '#8FC4F2'], [1, '#3A6EB8']], { x1: 0, y1: 0, x2: 1, y2: 1 })
  const body = `
<path d="M20 64 L2 52 L6 74Z" fill="#3A6EB8"/>
<path d="M18 64 C30 40 70 36 100 44 C120 50 128 70 112 82 C92 96 44 94 18 64Z" fill="url(#plume)"/>
<path d="M40 76 C64 90 100 88 112 80 C96 96 54 96 40 76Z" fill="#F7D6B8"/>
<circle cx="112" cy="46" r="20" fill="#7AB4EA"/>
<path d="M130 44 L148 48 L130 54Z" fill="#F2B04E"/>
<circle cx="118" cy="42" r="4" fill="#1A1A2A"/><circle cx="117" cy="41" r="1.4" fill="#FFFFFF"/>`
  return svgDoc(body, { px: 160, vw: 160, vh: 120, defs })
}

/** Bluebird wing. viewBox 120×80. Root at (10,64). */
export function birdWingSvg() {
  const body = `
<path d="M10 64 C20 30 60 6 110 10 C96 30 70 54 10 64Z" fill="#5A92D8"/>
<path d="M10 64 C40 40 70 26 104 16 M16 62 C46 50 70 42 92 34" stroke="#BFE0FF" stroke-width="2" fill="none" opacity="0.7"/>`
  return svgDoc(body, { px: 120, vw: 120, vh: 80 })
}

/** Red fox sitting, facing right. viewBox 260×260. Pivot at feet (130,250). Tail socket (88,232). */
export function foxBodySvg() {
  const defs =
    linear('fox', [[0, '#F6A45A'], [0.6, '#DE6E30'], [1, '#A84A22']], { x1: 0, y1: 0, x2: 1, y2: 0.5 }) +
    linear('foxHead', [[0, '#F8B068'], [1, '#C85A26']], { x1: 0, y1: 0, x2: 1, y2: 1 })
  const body = `
<ellipse cx="135" cy="250" rx="80" ry="7" fill="#1E2A24" opacity="0.35"/>
<path d="M150 120 C188 140 194 200 178 246 L92 246 C66 230 58 188 76 158 C90 130 120 116 150 120Z" fill="url(#fox)"/>
<path d="M150 128 C174 150 178 200 168 242 L140 242 C150 200 146 160 136 136Z" fill="#FFF3E6"/>
<path d="M76 200 C70 226 80 244 100 246 L120 246 C104 236 96 222 98 204Z" fill="#B85226"/>
<path d="M148 198 L144 248 h14 l3 -48Z" fill="#E87A3C"/><path d="M144 236 v12 h14 l1 -12Z" fill="#2E2020"/>
<path d="M168 196 L166 248 h13 l1 -50Z" fill="#D86A30"/><path d="M166 236 v12 h13 v-12Z" fill="#2E2020"/>
<path d="M140 72 L132 26 L166 60Z" fill="#D86A30"/><path d="M142 64 L138 38 L158 58Z" fill="#3A2622"/>
<path d="M162 62 L176 20 L192 66Z" fill="#E87A3C"/><path d="M168 60 L176 32 L186 62Z" fill="#3A2622"/>
<path d="M126 94 C126 70 148 56 172 58 C194 60 210 78 228 92 C214 104 192 114 168 116 C146 116 126 110 126 94Z" fill="url(#foxHead)"/>
<path d="M158 106 C180 116 204 106 224 96 C210 116 182 124 158 114Z" fill="#FFF3E6"/>
<circle cx="228" cy="92" r="5" fill="#2A1E1E"/>
<ellipse cx="184" cy="82" rx="5" ry="6" fill="#2A1E1E"/><circle cx="182" cy="80" r="2" fill="#FFFFFF"/>
<path d="M174 74 q10 -6 20 -1" stroke="#7A3A1E" stroke-width="2" fill="none"/>
<path d="M90 160 C100 136 126 122 150 124" stroke="#FFD2A0" stroke-width="4" fill="none" opacity="0.8" stroke-linecap="round"/>`
  return svgDoc(body, { px: 260, vw: 260, vh: 260, defs })
}

/** Fox tail sweeping left. viewBox 220×140. Root at (200,108). */
export function foxTailSvg() {
  const defs = linear('ftail', [[0, '#C85A26'], [1, '#F29A52']], { x1: 1, y1: 0, x2: 0, y2: 0 })
  const body = `
<path d="M204 114 C160 134 88 132 48 102 C22 82 18 56 38 44 C68 30 110 60 150 80 C174 92 192 98 204 104Z" fill="url(#ftail)"/>
<path d="M48 102 C22 82 18 56 38 44 C52 40 66 50 72 64 C60 70 54 86 48 102Z" fill="#FFF3E6"/>
<path d="M190 104 C150 96 110 80 70 56" stroke="#FFC890" stroke-width="3" fill="none" opacity="0.6"/>`
  return svgDoc(body, { px: 220, vw: 220, vh: 140, defs })
}

/** Red-crowned crane standing, facing left. viewBox 200×320. Pivot at feet (110,312). */
export function craneSvg() {
  const defs =
    linear('plum', [[0, '#FFFFFF'], [1, '#D6D2E2']], { x1: 0, y1: 0, x2: 1, y2: 1 })
  const body = `
<ellipse cx="112" cy="312" rx="50" ry="6" fill="#1E2A24" opacity="0.3"/>
<path d="M100 312 L104 204 M122 312 L117 204" stroke="#3A3440" stroke-width="5" stroke-linecap="round"/>
<path d="M92 312 h18 M116 312 h18" stroke="#3A3440" stroke-width="4" stroke-linecap="round"/>
<path d="M58 172 C76 130 150 120 178 150 C194 172 172 212 130 216 C98 220 66 206 58 172Z" fill="url(#plum)"/>
<path d="M146 150 C186 148 198 192 182 224 C170 204 160 194 138 188Z" fill="#2A2630"/>
<path d="M96 140 C120 150 150 152 172 148" stroke="#E8E4F2" stroke-width="3" fill="none"/>
<path d="M82 162 C62 124 72 92 70 70 C70 54 62 44 52 42" stroke="#2A2630" stroke-width="14" fill="none" stroke-linecap="round"/>
<path d="M82 162 C70 140 72 120 74 100" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linecap="round"/>
<ellipse cx="50" cy="40" rx="17" ry="12" fill="#FFFFFF"/>
<path d="M40 30 a11 8 0 0 1 18 0Z" fill="#D8344A"/>
<path d="M36 42 L4 50 L36 47Z" fill="#C8A060"/>
<circle cx="46" cy="38" r="2.6" fill="#1A1A20"/>`
  return svgDoc(body, { px: 200, vw: 200, vh: 320, defs })
}

/** Tawny owl sitting. viewBox 180×200. Pivot at feet (90,198). */
export function owlSvg() {
  const defs =
    linear('owl', [[0, '#B48A5C'], [1, '#6A4A34']], { x1: 0, y1: 0, x2: 0.6, y2: 1 }) +
    radial('disc', [[0, '#F4E4C4'], [1, '#D0B48A']])
  let marks = ''
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4 - (row % 2); i++) {
      const x = 62 + i * 18 + (row % 2) * 9
      const y = 128 + row * 18
      marks += `<path d="M${x - 5} ${y} l5 5 l5 -5" stroke="#5A3E2C" stroke-width="2" fill="none"/>`
    }
  }
  const body = `
<ellipse cx="90" cy="198" rx="50" ry="5" fill="#1E1A14" opacity="0.35"/>
<path d="M90 30 C140 30 160 80 158 130 C156 175 128 195 90 195 C52 195 24 175 22 130 C20 80 40 30 90 30Z" fill="url(#owl)"/>
<path d="M60 116 C60 160 76 186 90 188 C104 186 120 160 120 116 C110 104 70 104 60 116Z" fill="#E6CFA4"/>
${marks}
<path d="M42 48 L30 12 L66 38Z" fill="#6A4A34"/><path d="M138 48 L150 12 L114 38Z" fill="#6A4A34"/>
<ellipse cx="64" cy="78" rx="31" ry="29" fill="url(#disc)"/><ellipse cx="116" cy="78" rx="31" ry="29" fill="url(#disc)"/>
<circle cx="64" cy="78" r="16" fill="#F6C24A"/><circle cx="64" cy="78" r="8.5" fill="#1A1410"/><circle cx="60" cy="74" r="3.2" fill="#FFFFFF"/>
<circle cx="116" cy="78" r="16" fill="#F6C24A"/><circle cx="116" cy="78" r="8.5" fill="#1A1410"/><circle cx="112" cy="74" r="3.2" fill="#FFFFFF"/>
<path d="M84 94 L96 94 L90 110Z" fill="#E0A040"/>
<path d="M24 110 C8 140 18 180 50 190 C40 160 40 130 24 110Z" fill="#5A3E2C"/>
<path d="M156 110 C172 140 162 180 130 190 C140 160 140 130 156 110Z" fill="#5A3E2C"/>
<path d="M72 194 l-6 6 M76 194 v8 M80 194 l6 6 M100 194 l-6 6 M104 194 v8 M108 194 l6 6" stroke="#E0A040" stroke-width="3" stroke-linecap="round"/>`
  return svgDoc(body, { px: 180, vw: 180, vh: 200, defs })
}

/** Squirrel sitting with an acorn, facing left. viewBox 200×200. Pivot (100,196). Tail socket (134,182). */
export function squirrelBodySvg() {
  const defs = linear('sq', [[0, '#D8844A'], [1, '#8A4A26']], { x1: 0, y1: 0, x2: 1, y2: 1 })
  const body = `
<ellipse cx="100" cy="196" rx="44" ry="5" fill="#1E2A24" opacity="0.35"/>
<path d="M110 192 C70 192 60 150 70 120 C78 96 96 86 112 90 C130 96 142 130 140 160 C138 180 128 192 110 192Z" fill="url(#sq)"/>
<path d="M86 120 C80 140 82 170 96 188 C104 170 104 140 98 118Z" fill="#F4DCC0"/>
<ellipse cx="88" cy="76" rx="31" ry="27" fill="url(#sq)"/>
<path d="M96 56 L106 28 L114 60Z" fill="#8A4A26"/><path d="M100 56 L106 38 L110 58Z" fill="#E8A880"/>
<path d="M60 86 C70 98 90 100 100 92 C90 106 70 106 60 86Z" fill="#F4DCC0"/>
<circle cx="78" cy="72" r="4.5" fill="#1A1410"/><circle cx="76.5" cy="70.5" r="1.5" fill="#FFFFFF"/>
<circle cx="58" cy="80" r="3.4" fill="#3A2420"/>
<ellipse cx="72" cy="124" rx="12" ry="14" fill="#B07838"/><path d="M58 116 q14 -14 28 0Z" fill="#6A4424"/><path d="M72 104 v-6" stroke="#6A4424" stroke-width="3"/>
<path d="M98 110 C86 118 80 122 76 126" stroke="#8A4A26" stroke-width="9" stroke-linecap="round"/>
<ellipse cx="100" cy="192" rx="24" ry="7" fill="#8A4A26"/>`
  return svgDoc(body, { px: 200, vw: 200, vh: 200, defs })
}

/** Squirrel tail curling up. viewBox 160×220. Root at (30,196). */
export function squirrelTailSvg() {
  const defs = linear('sqt', [[0, '#9A5228'], [1, '#E09658']], { x1: 0, y1: 1, x2: 1, y2: 0 })
  const body = `
<path d="M30 200 C80 212 144 172 144 110 C144 50 102 18 70 28 C48 36 48 60 66 66 C92 74 102 100 92 130 C82 160 52 172 30 182Z" fill="url(#sqt)"/>
<path d="M120 60 C136 84 136 120 118 150 M98 40 C116 46 128 60 130 76" stroke="#F6C08A" stroke-width="3" fill="none" opacity="0.7" stroke-linecap="round"/>`
  return svgDoc(body, { px: 160, vw: 160, vh: 220, defs })
}

/** Cinderella pumpkin coach, facing right. viewBox 420×320. Wheels at (112,262) & (322,262) r 56. */
export function carriageSvg() {
  const defs =
    radial('pump', [[0, '#FFC27A'], [0.55, '#F08A3A'], [1, '#B4521E']], { cx: 0.4, cy: 0.4, r: 0.65 }) +
    radial('win', [[0, '#FFF4C8'], [1, '#FFB860']])
  let ribs = ''
  for (const dx of [-110, -60, 0, 60, 110]) {
    ribs += `<path d="M${210 + dx * 0.35} 40 C${210 + dx * 1.05} 80 ${210 + dx * 1.1} 220 ${210 + dx * 0.4} 256" stroke="#C0602A" stroke-width="4" fill="none" opacity="0.6"/>`
  }
  const body = `
<path d="M90 262 L330 262" stroke="#C89A3A" stroke-width="10" stroke-linecap="round"/>
<path d="M60 250 C40 240 30 222 40 206 M360 250 C384 240 394 222 382 204" stroke="#E8C060" stroke-width="7" fill="none" stroke-linecap="round"/>
<ellipse cx="210" cy="150" rx="158" ry="118" fill="url(#pump)"/>
${ribs}
<path d="M120 230 C160 250 260 250 300 230" stroke="#E8C060" stroke-width="6" fill="none"/>
<path d="M164 196 V118 C164 86 256 86 256 118 V196Z" fill="#7A3A1E"/>
<path d="M174 186 V120 C174 96 246 96 246 120 V186Z" fill="url(#win)"/>
<path d="M210 96 V186 M174 140 H246" stroke="#B07A2A" stroke-width="5"/>
<path d="M156 118 C156 80 264 80 264 118" stroke="#E8C060" stroke-width="7" fill="none"/>
<path d="M190 36 L198 10 L210 28 L222 10 L230 36Z" fill="#F2C96A"/><circle cx="210" cy="30" r="5" fill="#F7A8C8"/>
<path d="M184 40 C200 30 220 30 236 40" stroke="#E8C060" stroke-width="6" fill="none"/>
<path d="M70 120 C90 70 150 46 200 44" stroke="#FFE0B0" stroke-width="5" fill="none" opacity="0.7" stroke-linecap="round"/>`
  return svgDoc(body, { px: 420, vw: 420, vh: 320, defs })
}

/** Gold spoked carriage wheel. viewBox 120×120, centre pivot. */
export function wheelSvg() {
  let spokes = ''
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2
    spokes += `<path d="M60 60 L${60 + Math.cos(a) * 50} ${60 + Math.sin(a) * 50}" stroke="#E8C060" stroke-width="4"/>`
  }
  const body = `<circle cx="60" cy="60" r="54" fill="none" stroke="#C89A3A" stroke-width="9"/><circle cx="60" cy="60" r="54" fill="none" stroke="#F2D58F" stroke-width="3"/>${spokes}<circle cx="60" cy="60" r="11" fill="#F2C96A"/><circle cx="60" cy="60" r="5" fill="#B07A2A"/>`
  return svgDoc(body, { px: 120, vw: 120, vh: 120 })
}

/** White horse body + head, facing right. viewBox 300×240. Leg sockets y=150 at x 100,122 (hind) 206,226 (front). */
export function horseBodySvg() {
  const defs = linear('hz', [[0, '#FFFFFF'], [1, '#CFCBE2']], { x1: 0, y1: 0, x2: 0.3, y2: 1 })
  const body = `
<path d="M74 104 C52 102 36 122 30 156 C44 144 58 134 76 124Z" fill="#F2C96A"/>
<path d="M70 110 C70 80 110 70 160 72 C200 74 222 80 234 96 C242 120 232 150 202 158 C162 166 112 166 88 156 C74 148 68 130 70 110Z" fill="url(#hz)"/>
<path d="M206 92 C216 60 232 36 252 26 L274 44 C264 60 250 84 234 112Z" fill="url(#hz)"/>
<path d="M246 22 C264 14 288 30 298 52 C300 60 292 64 284 60 C276 56 266 52 258 50 C248 46 240 36 246 22Z" fill="url(#hz)"/>
<path d="M252 22 L256 4 L264 20Z" fill="#E6E2F2"/>
<circle cx="268" cy="34" r="3.2" fill="#2A2430"/>
<path d="M246 22 C230 40 222 60 210 92 C206 70 214 50 226 34 C232 26 238 22 246 22Z" fill="#F2C96A"/>
<path d="M238 30 C228 46 222 62 216 80" stroke="#FFE6A0" stroke-width="2" fill="none"/>
<path d="M254 16 C250 2 262 -2 268 8" stroke="#F7A8C8" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M200 96 C200 130 210 150 222 156 M120 80 C130 110 130 140 124 160" stroke="#D84A7A" stroke-width="5" fill="none"/>
<path d="M90 100 C110 80 160 74 200 80" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.9" stroke-linecap="round"/>`
  return svgDoc(body, { px: 300, vw: 300, vh: 240, defs })
}

/** Horse leg. viewBox 30×110. Pivot at hip (15,6). */
export function horseLegSvg() {
  const body = `<path d="M6 4 C4 40 8 70 9 96 L21 96 C22 70 26 40 24 4Z" fill="#E6E2F2"/><path d="M8 94 h14 l2 12 h-18Z" fill="#E8C060"/>`
  return svgDoc(body, { px: 30, vw: 30, vh: 110 })
}

/** Sealed letter. viewBox 160×110, centre pivot. */
export function letterSvg() {
  const body = `
<rect x="8" y="8" width="144" height="94" rx="6" fill="#FFF6E6"/>
<path d="M8 14 L80 62 L152 14" stroke="#E2CDB0" stroke-width="3" fill="none"/>
<path d="M8 102 L64 56 M152 102 L96 56" stroke="#EADBC4" stroke-width="2"/>
<circle cx="80" cy="62" r="13" fill="#D8344A"/><path d="M74 60 q6 -8 12 0 q-6 8 -12 0Z" fill="#F7A8B8"/>`
  return svgDoc(body, { px: 160, vw: 160, vh: 110 })
}

/** Butterfly wing (one side). viewBox 80×80. Root at (6,40). */
export function butterflyWingSvg() {
  const defs = linear('bw', [[0, '#F7A8C8'], [1, '#B79BE8']], { x1: 0, y1: 0, x2: 1, y2: 1 })
  const body = `<path d="M6 40 C10 6 60 0 74 18 C80 34 50 40 6 40Z" fill="url(#bw)"/><path d="M6 40 C30 44 60 50 60 66 C54 80 24 74 6 40Z" fill="url(#bw)" opacity="0.9"/><circle cx="52" cy="20" r="6" fill="#FFF0F6" opacity="0.8"/>`
  return svgDoc(body, { px: 80, vw: 80, vh: 80, defs })
}

/** Mailbox flag. viewBox 120×40. Pivot at hinge (8,20). */
export function mailFlagSvg() {
  const body = `<rect x="4" y="16" width="96" height="8" rx="3" fill="#6A4A3A"/><path d="M70 4 H116 V36 H70Z" fill="#D8344A"/><circle cx="8" cy="20" r="6" fill="#E8C060"/>`
  return svgDoc(body, { px: 120, vw: 120, vh: 40 })
}

/** Soft chimney smoke puff. */
export function smokeSvg() {
  const defs = blur('s', 9) + radial('p', [[0, '#E8E0F0', 0.9], [1, '#B8A8C8', 0]])
  const body = `<g filter="url(#s)"><circle cx="100" cy="100" r="62" fill="url(#p)"/><circle cx="72" cy="112" r="40" fill="#D8CCE4" opacity="0.6"/><circle cx="130" cy="88" r="36" fill="#F0E8F6" opacity="0.6"/></g>`
  return svgDoc(body, { px: 200, vw: 200, vh: 200, defs })
}
