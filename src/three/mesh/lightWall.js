import * as THREE from "three";
import fragment from "../../shader/lightWall/fragment.glsl";
import vertex from "../../shader/lightWall/vertex.glsl";
import { gsap } from "gsap";

export default class LightWall {
  constructor(
    radius = 5,
    length = 2,
    position = { x: 0, z: 0 },
    color = 0xff0000
  ) {
    // 创建圆柱几何体，12参数半径，3参数高度，4参数横截面多少，5参数z轴高度，6参数是否开启底面透明
    this.geometry = new THREE.CylinderGeometry(radius, radius, 5, 32, 1, true);
    this.geometry.computeBoundingBox();
    // 创建材质，这里采用着色器修改，注意这里的分模块
    this.material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      side: THREE.DoubleSide,
    });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.position.set(position.x, 1, position.z);
    let { min, max } = this.mesh.geometry.boundingBox;
    let uHeight = max.y - min.y;
    this.material.uniforms.uHeight = {
      value: uHeight,
    };

    gsap.to(this.mesh.scale, {
      x: length,
      z: length,
      duration: 1,
      repeat: -1,
      yoyo: true,
    });
  }
  remove() {
    this.mesh.remove();
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
