import {
  CanvasTexture,
  Curve,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshPhysicalMaterial,
  Path,
  RepeatWrapping,
  Shape,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  type BufferGeometry,
} from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/*
 * Machine parts modelled in code. Each has its axis along Z and is sized against the flange, which
 * has a radius of 1.
 */

type Point = [radius: number, height: number];

/** Rounds every corner of a closed profile so the edges catch the light like machined metal. */
function roundCorners(profile: Point[], radius: number): Vector2[] {
  const points = profile.map(([r, y]) => new Vector2(r, y));
  const out: Vector2[] = [];
  points.forEach((corner, i) => {
    const before = points[(i + points.length - 1) % points.length].clone().sub(corner);
    const after = points[(i + 1) % points.length].clone().sub(corner);
    const r = Math.min(radius, before.length() * 0.35, after.length() * 0.35);
    before.normalize();
    after.normalize();
    const at = (dir: Vector2, d: number) => corner.clone().addScaledVector(dir, d);
    const start = at(before, r);
    const end = at(after, r);
    // The extra outer points keep the neighbouring faces perfectly flat.
    out.push(at(before, r * 1.3));
    for (let s = 0; s <= 4; s++) {
      const t = s / 4;
      out.push(
        start
          .clone()
          .multiplyScalar((1 - t) ** 2)
          .addScaledVector(corner, 2 * t * (1 - t))
          .addScaledVector(end, t * t),
      );
    }
    out.push(at(after, r * 1.3));
  });
  out.push(out[0].clone());
  return out;
}

const turned = (profile: Point[], corner = 0.018, segments = 144) =>
  new LatheGeometry(roundCorners(profile, corner), segments).rotateX(Math.PI / 2);

const tube = (inner: number, outer: number, depth: number, corner?: number) =>
  turned(
    [
      [outer, -depth / 2],
      [outer, depth / 2],
      [inner, depth / 2],
      [inner, -depth / 2],
    ],
    corner,
  );

const plate = (shape: Shape, depth: number, bevel: number) =>
  toCreasedNormals(
    new ExtrudeGeometry(shape, {
      depth: depth - bevel * 2,
      bevelSize: bevel,
      bevelOffset: -bevel,
      bevelThickness: bevel,
      bevelSegments: 3,
      curveSegments: 64,
    }).translate(0, 0, bevel - depth / 2),
    0.5,
  );

const disc = (radius: number) => new Shape().absarc(0, 0, radius, 0, Math.PI * 2);
const hole = (x: number, y: number, r: number) => new Path().absarc(x, y, r, 0, Math.PI * 2, true);
const hexagon = (r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3;
    return new Vector2(Math.cos(a) * r, Math.sin(a) * r);
  });

/** Fine concentric tool marks, as left by a lathe. */
function toolMarks() {
  const canvas = document.createElement('canvas');
  canvas.width = 4;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    let seed = 7;
    for (let y = 0; y < canvas.height; y++) {
      seed = (seed * 16807) % 2147483647;
      const v = 150 + Math.round((seed / 2147483647) * 105);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, canvas.width, 1);
    }
  }
  const texture = new CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

/** The coil of a garter spring, bent into a ring. */
class GarterSpring extends Curve<Vector3> {
  constructor(
    private ring: number,
    private coil: number,
    private turns: number,
  ) {
    super();
  }

  override getPoint(t: number, target = new Vector3()) {
    const a = t * Math.PI * 2;
    const c = a * this.turns;
    const r = this.ring + Math.cos(c) * this.coil;
    return target.set(Math.cos(a) * r, Math.sin(a) * r, Math.sin(c) * this.coil);
  }
}

export function createParts() {
  const marks = toolMarks();
  const steel = new MeshPhysicalMaterial({
    color: '#c9ced4',
    metalness: 1,
    roughness: 0.34,
    roughnessMap: marks,
  });
  const polished = new MeshPhysicalMaterial({ color: '#dfe3e8', metalness: 1, roughness: 0.08 });
  const darkSteel = new MeshPhysicalMaterial({ color: '#59616c', metalness: 1, roughness: 0.36 });
  const rubber = new MeshPhysicalMaterial({
    color: '#15171b',
    roughness: 0.46,
    clearcoat: 0.25,
    clearcoatRoughness: 0.4,
  });
  const polyurethane = new MeshPhysicalMaterial({
    color: '#0d2f86',
    roughness: 0.3,
    clearcoat: 0.6,
    clearcoatRoughness: 0.25,
  });

  const group = (...parts: [BufferGeometry, MeshPhysicalMaterial][]) => {
    const g = new Group();
    for (const [geometry, material] of parts) g.add(new Mesh(geometry, material));
    return g;
  };

  const shaft = () =>
    group([
      turned(
        [
          [0.001, -2.75],
          [0.27, -2.75],
          [0.27, -1.95],
          [0.33, -1.95],
          [0.33, 1.2],
          [0.3, 1.2],
          [0.3, 1.26],
          [0.33, 1.26],
          [0.33, 1.9],
          [0.25, 1.9],
          [0.25, 2.75],
          [0.001, 2.75],
        ],
        0.03,
      ),
      steel,
    ]);

  const capScrew = () => {
    const head = disc(0.105);
    head.holes.push(new Path(hexagon(0.055).reverse()));
    return group(
      [plate(head, 0.13, 0.012).translate(0, 0, -0.065), polished],
      [
        new CylinderGeometry(0.08, 0.08, 0.02, 32).rotateX(Math.PI / 2).translate(0, 0, -0.03),
        darkSteel,
      ],
      [
        new CylinderGeometry(0.055, 0.055, 0.34, 32).rotateX(Math.PI / 2).translate(0, 0, 0.17),
        steel,
      ],
    );
  };

  const BOLTS = 6;
  const boltAt = (i: number): [number, number] => {
    const a = (i / BOLTS) * Math.PI * 2 + 0.3;
    return [Math.cos(a) * 0.8, Math.sin(a) * 0.8];
  };

  const flange = () => {
    const face = disc(1);
    face.holes.push(hole(0, 0, 0.5));
    for (let i = 0; i < BOLTS; i++) face.holes.push(hole(...boltAt(i), 0.07));
    const g = group(
      [plate(face, 0.2, 0.018), darkSteel],
      [tube(0.36, 0.6, 0.36, 0.03).translate(0, 0, -0.12), steel],
    );
    for (let i = 0; i < BOLTS; i++) {
      const screw = capScrew();
      screw.position.set(...boltAt(i), -0.1);
      g.add(screw);
    }
    return g;
  };

  const gasket = () => {
    const face = disc(0.97);
    face.holes.push(hole(0, 0, 0.55));
    for (let i = 0; i < BOLTS; i++) face.holes.push(hole(...boltAt(i), 0.075));
    return group([plate(face, 0.045, 0.008), rubber]);
  };

  const oRing = () => group([new TorusGeometry(0.66, 0.062, 40, 200), rubber]);

  const oilSeal = () =>
    group(
      [
        turned([
          [0.82, -0.14],
          [0.82, 0.14],
          [0.74, 0.14],
          [0.72, -0.07],
          [0.53, -0.07],
          [0.51, 0.1],
          [0.42, 0.1],
          [0.355, 0.02],
          [0.42, -0.14],
        ]),
        rubber,
      ],
      [
        new TubeGeometry(new GarterSpring(0.535, 0.026, 130), 2600, 0.0085, 6, true).translate(
          0,
          0,
          0.075,
        ),
        polished,
      ],
    );

  const bearing = () => {
    const depth = 0.15;
    const pitch = 0.6;
    const ball = 0.105;
    /** Race with a curved ball track facing the balls. */
    const race = (edge: number, land: number, dir: 1 | -1) => {
      const track: Point[] = [];
      for (let i = -5; i <= 5; i++) {
        const y = (i / 5) * 0.075;
        track.push([pitch + dir * Math.sqrt(ball * ball - y * y), y]);
      }
      return dir === 1
        ? turned(
            [[edge, -depth], [edge, depth], [land, depth], ...track.reverse(), [land, -depth]],
            0.014,
          )
        : turned([[land, -depth], ...track, [land, depth], [edge, depth], [edge, -depth]], 0.014);
    };
    const g = group(
      [race(0.84, 0.67, 1), steel],
      [race(0.34, 0.53, -1), steel],
      [tube(0.575, 0.625, 0.07, 0.01), darkSteel],
    );
    const sphere = new SphereGeometry(ball, 40, 28);
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2;
      const m = new Mesh(sphere, polished);
      m.position.set(Math.cos(a) * pitch, Math.sin(a) * pitch, 0);
      g.add(m);
    }
    return g;
  };

  const uSeal = () =>
    group([
      turned(
        [
          [0.7, -0.15],
          [0.73, 0.17],
          [0.66, 0.17],
          [0.57, 0],
          [0.49, 0],
          [0.4, 0.17],
          [0.34, 0.17],
          [0.36, -0.15],
        ],
        0.025,
      ),
      polyurethane,
    ]);

  const lockNut = () => {
    const shape = new Shape(hexagon(0.52));
    shape.holes.push(hole(0, 0, 0.26));
    return group([plate(shape, 0.26, 0.03), darkSteel], [tube(0.255, 0.44, 0.31, 0.02), steel]);
  };

  const dispose = () => {
    marks.dispose();
    for (const m of [steel, polished, darkSteel, rubber, polyurethane]) m.dispose();
  };

  return { shaft, flange, gasket, oRing, oilSeal, bearing, uSeal, lockNut, dispose };
}
