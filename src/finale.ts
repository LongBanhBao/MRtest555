import { Group, MathUtils, Vector3, type PerspectiveCamera } from 'three';
import { comets, split } from './comets';
import type { Journey } from './journey';
import { loadPortraits, type Portrait } from './portraits';
import { starTrails } from './star-trails';

// Slots are [centre x, centre y, height], in C1–5, B1–9, A1–11 order.
// Keep the star's descent clear. Give the bride the foreground on the
// left, then move the focus to the white winter hoods on the right.
type Slot = [number, number, number];
const wide: Slot[][] = [
  [
    [.131,.607,.449], [.317,.332,.487], [.494,.252,.443],
    [.691,.327,.502], [.877,.606,.54],
  ],
  [
    [.166,.44,.672], [.838,.743,.404], [.606,.208,.268],
    [.333,.216,.36], [.356,.673,.352], [.917,.227,.284],
    [.761,.345,.455], [.481,.283,.296], [.634,.634,.407],
  ],
  [
    [.651,.759,.316], [.584,.47,.242], [.302,.383,.411], [.211,.159,.234],
    [.334,.733,.29], [.912,.204,.292], [.092,.317,.362], [.149,.692,.395],
    [.737,.27,.463], [.858,.704,.473], [.477,.243,.41],
  ],
];
const square: Slot[][] = [
  [
    [.21,.332,.393], [.222,.752,.385], [.51,.232,.387],
    [.786,.744,.35], [.795,.314,.387],
  ],
  [
    [.187,.265,.422], [.621,.396,.229], [.67,.142,.221],
    [.457,.185,.287], [.865,.331,.276], [.131,.627,.245],
    [.778,.679,.417], [.398,.457,.216], [.322,.767,.261],
  ],
  [
    [.672,.768,.225], [.62,.508,.214], [.32,.363,.253], [.235,.14,.202],
    [.341,.715,.184], [.441,.151,.222], [.118,.313,.265], [.163,.61,.309],
    [.741,.229,.378], [.852,.625,.323], [.47,.416,.198],
  ],
];
const tall: Slot[][] = [
  [
    [.239,.368,.215], [.226,.763,.252], [.504,.146,.237],
    [.772,.761,.26], [.767,.404,.248],
  ],
  [
    [.248,.187,.268], [.205,.765,.205], [.838,.294,.177],
    [.601,.15,.169], [.187,.534,.182], [.855,.098,.14],
    [.796,.534,.213], [.441,.419,.168], [.787,.796,.186],
  ],
  [
    [.803,.791,.155], [.808,.625,.141], [.435,.36,.177], [.346,.2,.121],
    [.227,.516,.156], [.176,.112,.168], [.148,.315,.169], [.182,.687,.181],
    [.663,.137,.217], [.839,.335,.18], [.656,.496,.163],
  ],
];

function arrange(waves: Portrait[][], aspect: number) {
  const layout = aspect < .78 ? tall : aspect < 1.38 ? square : wide;
  const scale = Math.min(1, aspect / (layout === tall ? .46 : layout === square ? .98 : 1.7));
  const width = Math.min(aspect, 2.25);
  waves.forEach((wave, i) => wave.forEach(({anchor}, j) => {
    const [x,y,size] = layout[i][j];
    anchor.set((x-.5)*width, .5-y, size*scale);
  }));
}

export function shellLifetime(journey: Journey) {
  return (journey.land - journey.apex) / (1 + 2*split);
}

export function createFinale(star: Group) {
  const group = new Group();
  const amber = [1,.675,.265], frost = [.29,.77,1], jade = [.18,1,.76], blue = [.33,.44,1];
  const palette = [
    [frost, amber, frost, amber, frost],
    [frost, amber, frost, blue, amber, jade, amber, blue, frost],
    [amber, amber, frost, jade, blue, amber, frost, amber, frost, blue, amber],
  ];
  const waves = palette.map(colors => colors.map(rgb => ({
    anchor: new Vector3(), accent: new Vector3().fromArray(rgb),
  })));
  const portraits = loadPortraits(waves);
  const trails = starTrails();
  const tip = new Vector3();
  const launch = comets(waves[0], [], true);
  const shells = waves.map((wave,i) => comets(wave, waves[i+1] ?? []));
  group.add(launch.mesh, ...shells.map(shell => shell.mesh), portraits.group, trails.sparks);
  group.visible = false;
  let aspect = 0;

  function update(journey: Journey | undefined, t: number, height: number, camera: PerspectiveCamera) {
    group.visible = !!journey && t >= journey.launch && t < journey.land;
    if (!journey || !group.visible) return;
    if (aspect !== camera.aspect) {
      aspect = camera.aspect;
      arrange(waves, aspect);
      portraits.sort();
      for (const shell of shells) shell.link();
    }
    // A depth layer behind the tree. One local unit is a full frustum
    // height, shared by flight paths, 3D bursts and portrait particles.
    const depth = Math.hypot(camera.position.x, camera.position.z) + 34;
    group.quaternion.copy(camera.quaternion);
    group.position.set(0,0,-depth).applyQuaternion(camera.quaternion).add(camera.position);
    group.scale.setScalar(2 * depth * Math.tan(MathUtils.degToRad(camera.fov/2)));
    const flight = (t - journey.launch) / (journey.apex - journey.launch);
    launch.update(flight,height);
    // The next shell ignites at 86% of the preceding shell's life.
    // The third cloud's last ember expires exactly at the star's landing.
    const time = (t - journey.apex) / shellLifetime(journey);
    const wave = MathUtils.clamp(Math.floor(time/split), 0, 2);
    camera.updateMatrixWorld();
    star.getWorldPosition(tip).project(camera);
    trails.update(wave, time-wave*split, tip.y/2, aspect, height);
    shells.forEach((shell,i) => {
      const age = time - i*split;
      shell.update(age,height);
      portraits.update(i,age,height);
    });
  }
  return { group, update };
}
