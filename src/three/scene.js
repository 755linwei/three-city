import * as THREE from 'three'

// 初始化场景
const scene = new THREE.Scene()

// 天空盒子
// 设置的是立方体CubeTextureLoader：立方体贴图加载器
// 专门用来加载 6 张图拼成一个立方体盒子 的工具
// 可以统一设置路径前缀
const textureCubeLoader = new THREE.CubeTextureLoader().setPath('./textures/myModelPic/img/')
// const textureCube = textureCubeLoader.load(['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg'])
// const textureCube = textureCubeLoader.load(['7.png', '8.png', '9.png', '10.png', '11.png', '12.png'])
const textureCube = textureCubeLoader.load(['right.jpg', 'left.jpg', 'top.jpg', 'bottom.jpg', 'front.jpg', 'back.jpg'])
// 设置场景背景
// scene.background = textureCube
scene.background = textureCube
scene.environment = textureCube


export default scene