// Figures dessinées en SVG : panneaux (boîte 100x100), intersections, lignes, voyants.
const R = '#d2232a', B = '#1557b0', K = '#15181c', W = '#fff', Y = '#ffc914';
const T = (t, x, y, s, f = K) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="800" text-anchor="middle" fill="${f}" font-family="Overpass,Arial,sans-serif">${t}</text>`;
const P = (d, f = K, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const L = (d, c = K, w = 7) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="butt"/>`;
const tri = (i, bg = W) => `<path d="M50 8 94 86H6Z" fill="${bg}" stroke="${R}" stroke-width="10" stroke-linejoin="round"/>${i}`;
const ring = i => `<circle cx="50" cy="50" r="41" fill="${W}" stroke="${R}" stroke-width="11"/>${i}`;
const disc = i => `<circle cx="50" cy="50" r="46" fill="${B}" stroke="${W}" stroke-width="3"/>${i}`;
const sq = (i, c = B) => `<rect x="5" y="5" width="90" height="90" rx="8" fill="${c}" stroke="${W}" stroke-width="3"/>${i}`;
const fin = i => `<circle cx="50" cy="50" r="45" fill="${W}" stroke="${K}" stroke-width="2"/>${i}${L('M24 78 78 24', K, 7)}`;
const car = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 18V9l4-1 4-8h12l4 8 4 1v9z" fill="${c}"/><path d="M9 7l2-5h6l2 5z" fill="#fff"/><path d="M2 18h6v4H2zM20 18h6v4h-6z" fill="${c}"/></g>`;
const man = (x, y, s = 1, c = K) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="-19" r="2.6" fill="${c}"/><path d="M0-12V4L-8 18M0 4 8 18M0-9-9 0M0-9 9-1"/></g>`;
const up = (x, y1, y2, c, w = 8) => L(`M${x} ${y1}V${y2 + 14}`, c, w) + P(`M${x} ${y2} ${x + 13} ${y2 + 18}H${x - 13}Z`, c);
const down = (x, y1, y2, c, w = 8) => L(`M${x} ${y1}V${y2 - 14}`, c, w) + P(`M${x} ${y2} ${x + 13} ${y2 - 18}H${x - 13}Z`, c);

// id : [nom, sens, dessin, famille]
const SIGNS = {
  stop: ['Stop', 'Arrêt obligatoire à la ligne, puis cédez le passage à droite et à gauche', `<path d="M31 4h38l27 27v38L69 96H31L4 69V31z" fill="${R}" stroke="#fff" stroke-width="4"/>${T('STOP', 50, 60, 29, W)}`, 'Priorité'],
  cedez: ['Cédez le passage', 'Cédez le passage à droite et à gauche ; arrêt seulement si nécessaire', `<path d="M50 92 6 14H94Z" fill="#fff" stroke="${R}" stroke-width="11" stroke-linejoin="round"/>`, 'Priorité'],
  prio: ['Route prioritaire', 'Vous êtes prioritaire à toutes les intersections, jusqu’au panneau de fin', `<rect x="17" y="17" width="66" height="66" rx="5" fill="#fff" stroke="#999" transform="rotate(45 50 50)"/><rect x="27" y="27" width="46" height="46" rx="2" fill="${Y}" transform="rotate(45 50 50)"/>`, 'Priorité'],
  finprio: ['Fin de route prioritaire', 'Votre priorité s’arrête : la priorité à droite peut redevenir la règle', `<rect x="17" y="17" width="66" height="66" rx="5" fill="#fff" stroke="#999" transform="rotate(45 50 50)"/><rect x="27" y="27" width="46" height="46" rx="2" fill="${Y}" transform="rotate(45 50 50)"/>${L('M24 76 76 24', K, 7)}`, 'Priorité'],
  ab1: ['Intersection, priorité à droite', 'À la prochaine intersection, cédez le passage aux véhicules venant de droite', tri(L('M36 46 64 74M64 46 36 74', K, 9)), 'Priorité'],
  ab2: ['Priorité ponctuelle', 'Vous êtes prioritaire à la prochaine intersection seulement', tri(up(50, 78, 30, K, 9) + L('M33 62H67', K, 5)), 'Priorité'],
  gira: ['Carrefour à sens giratoire', 'Giratoire à l’approche : cédez le passage aux usagers déjà sur l’anneau', tri([0, 120, 240].map(a => `<g transform="rotate(${a} 50 60)">${L('M39 52A14 14 0 0 1 58 48', K, 5)}${P('M55 40 66 53 52 55Z')}</g>`).join('')), 'Priorité'],
  b15: ['Cédez le passage en sens inverse', 'Passage étroit : laissez passer les véhicules venant d’en face', ring(up(37, 74, 28, K, 8) + down(63, 28, 74, R, 8)), 'Priorité'],
  c18: ['Priorité sur le sens inverse', 'Passage étroit : vous passez avant les véhicules venant d’en face', sq(up(62, 82, 18, W, 11) + down(34, 32, 78, R, 8)), 'Priorité'],
  interdit: ['Sens interdit', 'Accès interdit à tous les véhicules dans ce sens', `<circle cx="50" cy="50" r="46" fill="${R}" stroke="#fff" stroke-width="3"/><rect x="18" y="41" width="64" height="18" fill="#fff"/>`, 'Interdiction'],
  b0: ['Circulation interdite', 'Circulation interdite à tout véhicule, dans les deux sens', ring(''), 'Interdiction'],
  v50: ['Vitesse limitée à 50', 'Interdiction de dépasser 50 km/h', ring(T('50', 50, 65, 42)), 'Interdiction'],
  finv50: ['Fin de limitation à 50', 'La limitation à 50 km/h prend fin', fin(T('50', 50, 64, 40)), 'Interdiction'],
  depass: ['Dépassement interdit', 'Interdiction de dépasser les véhicules à moteur autres que deux-roues sans side-car', ring(car(21, 40, R) + car(51, 40, K)), 'Interdiction'],
  findep: ['Fin d’interdiction de dépasser', 'Le dépassement est à nouveau possible si les conditions le permettent', fin(car(20, 40, '#666') + car(51, 40, '#666')), 'Interdiction'],
  gauche: ['Interdiction de tourner à gauche', 'Interdit de tourner à gauche à la prochaine intersection', ring(L('M62 76V46H42', K, 9) + P('M26 46 44 33V59Z') + L('M21 21 79 79', R, 9)), 'Interdiction'],
  statio: ['Stationnement interdit', 'Stationnement interdit, mais l’arrêt reste autorisé', `<circle cx="50" cy="50" r="40" fill="${B}" stroke="${R}" stroke-width="11"/>${L('M22 22 78 78', R, 10)}`, 'Interdiction'],
  arret: ['Arrêt et stationnement interdits', 'Ni arrêt, ni stationnement', `<circle cx="50" cy="50" r="40" fill="${B}" stroke="${R}" stroke-width="11"/>${L('M22 22 78 78M78 22 22 78', R, 10)}`, 'Interdiction'],
  droite: ['Obligation de tourner à droite', 'Direction obligatoire à la prochaine intersection : à droite', disc(L('M36 78V46H58', W, 11) + P('M78 46 56 30V62Z', W)), 'Obligation'],
  min30: ['Vitesse minimale 30', 'Obligation de rouler au moins à 30 km/h', disc(T('30', 50, 65, 42, W)), 'Obligation'],
  chaines: ['Chaînes à neige obligatoires', 'Chaînes obligatoires sur au moins deux roues motrices', disc(`<ellipse cx="50" cy="50" rx="17" ry="30" fill="#fff"/>${L('M34 36 66 64M34 64 66 36M33 50H67', B, 4)}`), 'Obligation'],
  virage: ['Virage à droite', 'Virage dangereux à droite à l’approche', tri(L('M42 78V62Q42 54 50 50L56 46', K, 9) + P('M66 38 64 56 49 42Z')), 'Danger'],
  dosane: ['Cassis ou dos-d’âne', 'Déformation de la chaussée : ralentissez', tri(P('M24 76Q30 58 38 58T50 70 62 58 76 76Z')), 'Danger'],
  retreci: ['Chaussée rétrécie', 'La chaussée se rétrécit des deux côtés', tri(L('M35 78V66L43 54V38M65 78V66L57 54V38', K, 6)), 'Danger'],
  double: ['Circulation dans les deux sens', 'Vous allez croiser des véhicules venant en face', tri(down(40, 42, 78, K, 6) + up(60, 78, 42, K, 6)), 'Danger'],
  feux: ['Feux tricolores', 'Annonce de feux tricolores', tri(`<rect x="40" y="34" width="20" height="46" rx="5" fill="${K}"/><circle cx="50" cy="43" r="6" fill="${R}"/><circle cx="50" cy="57" r="6" fill="#f90"/><circle cx="50" cy="71" r="6" fill="#1a9c4b"/>`), 'Danger'],
  enfants: ['Endroit fréquenté par des enfants', 'École ou aire de jeux à proximité : ralentissez', tri(man(40, 62, .85) + man(60, 66, .65)), 'Danger'],
  anipieton: ['Annonce de passage pour piétons', 'Un passage piéton se trouve plus loin : préparez-vous à céder le passage', tri(man(50, 56, .85) + L('M30 78h7M41 78h7M52 78h7M63 78h7', K, 5)), 'Danger'],
  barriere: ['Passage à niveau avec barrières', 'Passage à niveau muni de barrières', tri(L('M30 56H70M30 68H70M34 50V78M46 50V78M58 50V78M68 50V78', K, 5)), 'Danger'],
  danger: ['Danger', 'Danger signalé par un panonceau', tri(P('M45 36H55L53 62H47Z') + `<circle cx="50" cy="71" r="5" fill="${K}"/>`), 'Danger'],
  travaux: ['Rétrécissement temporaire', 'Fond jaune : signalisation temporaire de chantier, qui prime sur la permanente', tri(L('M35 78V66L43 54V38M65 78V66L57 54V38', K, 6), Y), 'Danger'],
  unique: ['Sens unique', 'Voie à sens unique', sq(up(50, 84, 16, W, 16)), 'Indication'],
  impasse: ['Impasse', 'Voie sans issue', sq(L('M50 86V34', W, 14) + L('M26 27H74', R, 15)), 'Indication'],
  pieton: ['Passage pour piétons', 'Passage piéton à cet endroit', sq(P('M50 16 84 80H16Z', W) + man(50, 56, .8) + L('M28 75h8M41 75h8M54 75h8M67 75h6', K, 4)), 'Indication'],
  parking: ['Parking', 'Lieu aménagé pour le stationnement', sq(T('P', 50, 75, 70, W)), 'Indication'],
  autoroute: ['Début d’autoroute', 'Les règles de l’autoroute commencent', sq(P('M40 86 46 22h3v64zM60 86 54 22h-3v64z', W) + L('M22 44H78', W, 8) + L('M28 44v12M72 44v12', W, 5)), 'Indication'],
  zone30: ['Zone 30', 'Entrée de zone limitée à 30 km/h pour tous', `<rect x="5" y="5" width="90" height="90" rx="6" fill="#fff" stroke="#777" stroke-width="2"/><circle cx="50" cy="40" r="25" fill="#fff" stroke="${R}" stroke-width="7"/>${T('30', 50, 50, 27)}${T('ZONE', 50, 88, 19)}`, 'Indication'],
  rencontre: ['Zone de rencontre', 'Piétons prioritaires, même sur la chaussée ; 20 km/h maximum', sq(P('M14 50V32L27 20 40 32V50Z', W) + man(62, 40, .8, W) + car(22, 60, W, 1) + `<circle cx="74" cy="74" r="14" fill="#fff" stroke="${R}" stroke-width="4"/>${T('20', 74, 80, 15)}`), 'Indication'],
};
const sign = (id, x = 0, y = 0, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${(SIGNS[id] || SIGNS.danger)[2]}</g>`;
const svg = (w, h, i, t = '') => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${t}">${i}</svg>`;

const G = '#6f9b57', A = '#4b5058';
const topcar = (x, y, r, c, n, path) => `<g transform="translate(${x} ${y}) rotate(${r})">${path ? `<path d="${path}" fill="none" stroke="${Y}" stroke-width="5" stroke-dasharray="9 5" marker-end="url(#ah)"/>` : ''}<rect x="-12" y="-22" width="24" height="44" rx="7" fill="${c}" stroke="#0005"/><rect x="-9" y="-12" width="18" height="9" rx="2" fill="#dfeaf5"/><rect x="-9" y="9" width="18" height="6" rx="2" fill="#dfeaf5"/></g><text x="${x}" y="${y + 6}" font-size="14" font-weight="800" text-anchor="middle" fill="${c === Y || c === W ? K : W}" font-family="Overpass,Arial">${n || ''}</text>`;
const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0 10 5 0 10z" fill="${Y}"/></marker></defs>`;
const turn = (t, d) => ({ h: `M0-25V-${d + 45}`, d: `M0-25V-${d - 40}Q0-${d - 20} 20-${d - 20}H62`, g: `M0-25V-${d}Q0-${d + 20}-20-${d + 20}H-82` })[t];
// cars : [bras S/N/E/O, couleur, lettre, trajet h/d/g] ; signs : {S:'stop'}
const COL = { bleu: '#1557b0', rouge: '#c81e28', jaune: Y, blanc: W, vert: '#16734a' };
const inter = ({ cars = [], signs = {} }) => {
  const pos = { S: [220, 215, 0, 85], N: [180, 45, 180, 85], E: [330, 110, -90, 130], O: [70, 150, 90, 130] }, sp = { S: [248, 178], N: [112, 42], E: [258, 46], O: [106, 178] };
  return svg(400, 260, `${defs}<rect width="400" height="260" fill="${G}"/><path d="M160 0h80v260h-80zM0 90h400v80H0z" fill="${A}"/><path d="M200 0V84M200 176V260M0 130H154M246 130H400" stroke="#fff" stroke-width="3" stroke-dasharray="12 9"/>` +
    Object.entries(signs).map(([k, v]) => sign(v, ...sp[k], .42)).join('') + cars.map(([a, c, n, t]) => topcar(pos[a][0], pos[a][1], pos[a][2], COL[c], n, turn(t, pos[a][3]))).join(''), 'Intersection vue de dessus');
};
const ronde = () => svg(400, 260, `${defs}<rect width="400" height="260" fill="${G}"/><path d="M165 0h70v260h-70zM0 95h400v70H0z" fill="${A}"/><circle cx="200" cy="130" r="88" fill="${A}"/><circle cx="200" cy="130" r="38" fill="#86b26c" stroke="#fff" stroke-width="3"/>${topcar(137, 130, 180, COL.rouge, 'B')}${topcar(220, 236, 0, COL.bleu, 'A')}${sign('gira', 262, 214, .42)}`, 'Giratoire vu de dessus');
const ligne = k => {
  const l = { continue: '<path d="M200 0V260" stroke="#fff" stroke-width="6"/>', discontinue: '<path d="M200 0V260" stroke="#fff" stroke-width="6" stroke-dasharray="22 46"/>', dissuasion: '<path d="M200 0V260" stroke="#fff" stroke-width="6" stroke-dasharray="36 14"/>', mixte: '<path d="M194 0V260" stroke="#fff" stroke-width="6"/><path d="M208 0V260" stroke="#fff" stroke-width="6" stroke-dasharray="22 24"/>', mixte2: '<path d="M206 0V260" stroke="#fff" stroke-width="6"/><path d="M192 0V260" stroke="#fff" stroke-width="6" stroke-dasharray="22 24"/>' }[k] || '';
  return svg(400, 260, `<rect width="400" height="260" fill="${G}"/><rect x="110" width="180" height="260" fill="${A}"/>${l}${topcar(247, 205, 0, COL.bleu, 'A')}${topcar(247, 80, 0, COL.blanc, 'B')}`, 'Route vue de dessus');
};
const velo = () => svg(400, 260, `<rect width="400" height="260" fill="${G}"/><rect x="110" width="180" height="260" fill="${A}"/><path d="M200 0V260" stroke="#fff" stroke-width="6" /><g transform="translate(268 90)"><path d="M0-20V20" stroke="#111" stroke-width="5"/><ellipse rx="8" ry="10" fill="${R}"/><circle cy="-3" r="5" fill="#fff"/><path d="M-9-12H9" stroke="#111" stroke-width="3"/></g>${topcar(247, 205, 0, COL.bleu, 'A')}`, 'Voiture derrière un cycliste, ligne continue');
const feu = (c, f) => svg(400, 260, `<rect width="400" height="260" fill="#9cc8ea"/><path d="M0 205H400V260H0z" fill="${A}"/><rect x="194" y="180" width="12" height="50" fill="#333"/><rect x="160" y="18" width="80" height="176" rx="14" fill="${K}"/>${['rouge', 'orange', 'vert'].map((n, i) => `<circle cx="200" cy="${50 + i * 56}" r="22" fill="${n === c ? { rouge: '#f0282f', orange: '#ff9d0a', vert: '#22c55e' }[n] : '#343a42'}"/>`).join('')}${f ? `<rect x="250" y="138" width="52" height="52" rx="10" fill="${K}"/><path d="M260 160h18v-10l17 14-17 14v-10h-18z" fill="${Y}"/>` : ''}`, 'Feu tricolore ' + c);
const VOY = {
  frein: [R, '<circle cx="50" cy="50" r="24" fill="none" stroke="C" stroke-width="6"/><path d="M50 36v18M50 60v5" stroke="C" stroke-width="7"/><path d="M19 28a38 38 0 0 0 0 44M81 28a38 38 0 0 1 0 44" fill="none" stroke="C" stroke-width="6"/>'],
  huile: [R, '<path d="M18 46l14 2 8-8h24l8 8 18-9-18 30H34l-4-12-12-5z" fill="C"/><path d="M46 40v-7h-8M46 33h10" stroke="C" stroke-width="5" fill="none"/><circle cx="90" cy="56" r="4" fill="C"/>'],
  batterie: [R, '<rect x="16" y="34" width="68" height="40" rx="3" fill="none" stroke="C" stroke-width="6"/><path d="M24 33v-8h12v8M64 33v-8h12v8" fill="C"/><path d="M26 54h14M60 54h14M67 47v14" stroke="C" stroke-width="5"/>'],
  temp: [R, '<path d="M50 16v42M50 22h13M50 34h13" stroke="C" stroke-width="7" fill="none"/><circle cx="50" cy="62" r="9" fill="C"/><path d="M16 72q8-8 16 0t16 0 16 0 16 0M16 84q8-8 16 0t16 0 16 0 16 0" stroke="C" stroke-width="5" fill="none"/>'],
  croisement: ['#1faa59', '<path d="M50 24h12a26 26 0 0 1 0 52H50z" fill="C"/><path d="M42 30 14 38M42 43 14 51M42 57 14 65M42 70 14 78" stroke="C" stroke-width="6"/>'],
  route: ['#2f7bf0', '<path d="M50 24h12a26 26 0 0 1 0 52H50z" fill="C"/><path d="M42 30H14M42 43H14M42 57H14M42 70H14" stroke="C" stroke-width="6"/>'],
  pneu: ['#f59e0b', '<path d="M32 76C10 56 22 30 28 20M68 76c22-20 10-46 4-56M28 78h44" fill="none" stroke="C" stroke-width="6"/><path d="M50 32v24M50 62v7" stroke="C" stroke-width="7"/>'],
};
const voyant = k => svg(400, 200, `<rect width="400" height="200" fill="#14171b"/><path d="M60 200a140 140 0 0 1 280 0" fill="none" stroke="#3a4049" stroke-width="6"/><g transform="translate(140 50) scale(1.2)">${VOY[k][1].replaceAll('"C"', `"${VOY[k][0]}"`)}</g>`, 'Voyant du tableau de bord');
const barres = rows => `<div class="barres">${rows.map(([n, r, f, t]) => `<p><b>${n}</b><span><i style="width:${r / 1.75}%"></i><u style="width:${f / 1.75}%"></u></span><em>${t}</em></p>`).join('')}<small>Bleu : réaction. Rouge : freinage. Ordres de grandeur, route sèche.</small></div>`;

// f : {s:'stop'} | {x:{cars,signs}} | {l:'continue'} | {v:'frein'} | {feu:'rouge',fl:1} | {ronde:1} | {velo:1}
function figure(f) {
  try {
    if (!f) return '';
    if (f.s) { const a = [].concat(f.s).slice(0, 3); return svg(400, 220, `<rect width="400" height="220" fill="#9cc8ea"/><path d="M0 176Q110 130 220 168T400 150V220H0z" fill="${G}"/>` + a.map((id, i) => { const x = 400 * (i + 1) / (a.length + 1); return `<rect x="${x - 4}" y="120" width="8" height="100" fill="#8a9098"/>` + sign(id, x - 65, 20, 1.3); }).join(''), 'Panneau de signalisation'); }
    if (f.x) return inter(f.x);
    if (f.l) return ligne(f.l);
    if (f.v) return voyant(f.v);
    if (f.feu) return feu(f.feu, f.fl);
    if (f.ronde) return ronde();
    if (f.velo) return velo();
    if (f.arret) return barres([['50', 14, 11, '25 m'], ['90', 25, 56, '81 m'], ['130', 36, 133, '169 m']]);
  } catch (e) { }
  return '';
}
