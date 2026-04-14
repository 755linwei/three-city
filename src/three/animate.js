import * as THREE from 'three'
import camera from './camera'
import controls from './controls'
import renderer from './renderer'
import scene from './scene'

const clock = new THREE.Clock()

// 🔥 新增：全局动画更新队列（所有物体动画都放这里）
const updateList = []

function animate() {
  requestAnimationFrame(animate)
  controls.update()
  
  // 🔥 执行所有物体的 update 方法
  const delta = clock.getDelta()
  updateList.forEach((fn) => fn(delta))

  renderer.render(scene, camera)
}

// 🔥 导出添加动画的方法
export function addUpdate(fn) {
  updateList.push(fn)
}

export default animate