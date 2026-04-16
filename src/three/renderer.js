import * as THREE from "three";

// 初始化渲染器
const renderer = new THREE.WebGLRenderer({
  // 抗锯齿
  antialias: true,
   alpha: true, // 画布背景透明
   preserveDrawingBuffer:true,//想把canvas画布上内容下载到本地，需要设置为true
});
// 设置渲染尺寸大小
renderer.setSize(window.innerWidth, window.innerHeight);
// 开启深度测试（默认开启，确保没被关闭）
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

export default renderer;
