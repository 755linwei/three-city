import * as THREE from "three";

export default class Rain {
  constructor() {
    // 创建组
    this.group = new THREE.Group();

    // 纹理加载器
    const texLoader = new THREE.TextureLoader();

    // 透明雨滴贴图（你可以换成自己的透明PNG）
    this.texture = texLoader.load("./textures/images/water.png");

    // 精灵材质
    this.material = new THREE.SpriteMaterial({
      map: this.texture,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });

    // 批量创建雨滴
    this.createRainDrops();
  }

  // 创建大量雨滴
  createRainDrops() {
    for (let i = 0; i < 9000; i++) {
      const sprite = new THREE.Sprite(this.material);
      this.group.add(sprite);
      sprite.scale.set(1.5, 4, 1); // 雨滴形状：竖长

      // 随机分布
      const x = 1000 * (Math.random() - 0.5);
      const y = 600 * Math.random();
      const z = 1000 * (Math.random() - 0.5);
      sprite.position.set(x, y, z);
      // ✨ 核心修改：为每个雨滴赋予一个随机的下落速度 ✨
      // 速度在 40 到 80 之间随机，这样每个雨滴下落快慢不一
     sprite.userData.velocity = 40 + Math.random() * 40;
    }
  }

  // 雨滴下落动画（在 animate 里调用）
update(delta) {
  this.group.children.forEach((sprite) => {
    if (sprite.isSprite) {
      // sprite.position.y -= delta * 60
      // ✨ 核心修改：使用每个雨滴自己的速度 ✨
        sprite.position.y -= delta * sprite.userData.velocity;
      if (sprite.position.y < 0) {
        sprite.position.y = 600
      }
    }
  })
}

  // 销毁（和 Flyline 风格一致）
  remove() {
    this.group.removeFromParent();
    this.group.children.forEach((child) => {
      child.geometry?.dispose();
      child.material?.dispose();
    });
    this.material.dispose();
    this.texture.dispose();
  }
}