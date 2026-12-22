import { Group, MathUtils, Vector3, type PerspectiveCamera } from 'three';
import { comets, split } from './comets';
import type { Journey } from './journey';
import { loadPortraits, type Portrait } from './portraits';

// Each entry is [horizontal centre, vertical centre, height]. The opening
// arch frames the star, then the two wings descend with it. Heights refer
// to the viewport height; scaling both axes together preserves proportions.
type Slot = [number, number, number];
const wide: Slot[][] = [
  [
    [.125,.541,.389], [.312,.313,.445], [.5,.228,.392],
    [.688,.313,.445], [.875,.539,.454],
  ],
  [
    [.106,.31,.375], [.297,.237,.36], [.5,.216,.368], [.698,.245,.364], [.887,.315,.37],
    [.125,.701,.382], [.323,.624,.375], [.677,.624,.369], [.875,.701,.382],
  ],
  [
    [.112,.284,.353], [.303,.222,.356], [.5,.204,.352], [.697,.225,.318], [.888,.282,.364],
    [.086,.696,.297], [.239,.604,.327], [.385,.674,.307],
    [.615,.674,.288], [.766,.604,.302], [.914,.697,.318],
  ],
];
const square: Slot[][] = [
  [
    [.19,.344,.338], [.202,.813,.296], [.5,.217,.355], [.798,.813,.296], [.81,.344,.355],
  ],
  [
    [.176,.2,.305], [.5,.166,.274], [.82,.2,.309],
    [.13,.53,.27], [.356,.431,.26], [.644,.43,.275], [.87,.526,.275],
    [.268,.767,.318], [.732,.767,.31],
  ],
  [
    [.18,.19,.291], [.5,.158,.271], [.82,.19,.291],
    [.146,.491,.234], [.372,.424,.247], [.628,.424,.244], [.85,.503,.253],
    [.134,.788,.245], [.35,.697,.222], [.65,.701,.236], [.86,.795,.251],
  ],
];
const tall: Slot[][] = [
  [
    [.24,.363,.205], [.219,.789,.229], [.5,.143,.223], [.781,.789,.231], [.766,.357,.215],
  ],
  [
    [.184,.144,.164], [.5,.108,.159], [.816,.144,.167],
    [.178,.341,.181], [.822,.341,.178], [.201,.53,.179], [.799,.53,.184],
    [.195,.794,.188], [.805,.794,.203],
  ],
  [
    [.178,.133,.144], [.5,.109,.171], [.822,.137,.167],
    [.171,.31,.142], [.5,.272,.151], [.829,.317,.166],
    [.18,.494,.184], [.5,.449,.17], [.82,.496,.153],
    [.184,.683,.174], [.816,.683,.184],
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

export function createFinale() {
  const group = new Group();
  const amber = [1,.53,.06], frost = [.29,.85,1], jade = [.12,1,.68], blue = [.14,.43,1];
  const palette = [
    [frost, amber, frost, amber, frost],
    [amber, blue, jade, blue, amber, frost, amber, amber, frost],
    [blue, jade, amber, jade, blue, amber, frost, amber, amber, frost, amber],
  ];
  const waves = palette.map(colors => colors.map(rgb => ({
    anchor: new Vector3(), accent: new Vector3().fromArray(rgb),
  })));
  const portraits = loadPortraits(waves);
  const launch = comets(waves[0], [], true);
  const shells = waves.map((wave,i) => comets(wave, waves[i+1] ?? []));
  group.add(launch.mesh, ...shells.map(shell => shell.mesh), portraits.group);
  group.visible = false;
  let aspect = 0;

  function update(journey: Journey | undefined, t: number, height: number, camera: PerspectiveCamera) {
    group.visible = !!journey && t >= journey.launch && t < journey.land;
    if (!journey || !group.visible) return;
    if (aspect !== camera.aspect) {
      aspect = camera.aspect;
      arrange(waves, aspect);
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
    const time = (t - journey.apex) / (journey.land - journey.apex) * (1 + 2*split);
    shells.forEach((shell,i) => {
      const age = time - i*split;
      shell.update(age,height);
      portraits.update(i,age,height);
    });
  }
  return { group, update };
}
