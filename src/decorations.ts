import {
  BufferGeometry, Color, CylinderGeometry, DoubleSide, Float32BufferAttribute, Group,
  InstancedMesh, Mesh, MeshBasicMaterial, MeshPhongMaterial, Object3D,
  SphereGeometry, Vector3,
} from 'three';
import type { FairyLights } from './lights';

export interface Ornament {
  position: Vector3;
  radius: number;
  color: number;
}

export function baubles(items: Ornament[]) {
  const group = new Group();
  const balls = new InstancedMesh(
    new SphereGeometry(1, 16, 12),
    new MeshPhongMaterial({ shininess: 55, specular: 0xffe9b8 }),
    items.length,
  );
  const caps = new InstancedMesh(
    new CylinderGeometry(.2, .25, .24, 8),
    new MeshBasicMaterial({ color: 0xe6b253 }),
    items.length,
  );
  const obj = new Object3D();
  items.forEach(({ position, radius, color }, i) => {
    obj.position.copy(position);
    obj.scale.setScalar(radius);
    obj.updateMatrix();
    balls.setMatrixAt(i, obj.matrix);
    balls.setColorAt(i, new Color(color));
    obj.position.y += radius;
    obj.updateMatrix();
    caps.setMatrixAt(i, obj.matrix);
  });
  group.add(balls, caps);
  return group;
}

export function topper(lights: FairyLights) {
  const group = new Group();
  const vertices: number[] = [];
  const colors: number[] = [];
  const center = new Vector3(0, 22.15, 0);
  const palette = [0xfffaba, 0xffad24, 0xffdf62, 0xffc335, 0xfff6a0];
  const points = Array.from({ length: 10 }, (_, i) => {
    const angle = i * Math.PI / 5;
    const r = i % 2 === 0 ? 1.25 : .53;
    return new Vector3(Math.sin(angle) * r, Math.cos(angle) * r, 0);
  });
  for (const side of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const a = points[i], b = points[(i + 1) % 10];
      vertices.push(0, 0, side * .36, a.x, a.y, 0, b.x, b.y, 0);
      const tint = new Color(palette[(i * 3) % 5]);
      colors.push(1, .98, .77, tint.r, tint.g, tint.b, tint.r, tint.g, tint.b);
    }
    lights.add(center.clone().setZ(side * .4), 8.2, true);
  }
  for (let i = 0; i < points.length; i += 2) {
    lights.add(points[i].clone().add(center), 1.32);
  }
  const gem = new BufferGeometry();
  gem.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  gem.setAttribute('color', new Float32BufferAttribute(colors, 3));
  const star = new Mesh(gem, new MeshBasicMaterial({ side: DoubleSide, vertexColors: true }));
  star.position.copy(center);
  const stem = new Mesh(new CylinderGeometry(.058, .09, 1.27, 10), new MeshBasicMaterial({ color: 0xffcf56 }));
  stem.position.y = 21.32;
  group.add(star, stem);
  return group;
}
