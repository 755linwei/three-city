<template>
  <div class="scene" ref="sceneDiv"></div>
   <div class="tool">工具箱
      <button id="download">下载当前画布为图片</button>
      <button id="switchWeather">晴天/雨天切换</button>
    </div>
     <div id="container">
        <!-- 进度条 -->
        <div id="per"> </div>
    </div>
</template>
<script setup lang="js" name="Scene">
// 引入 Vue3 组合式 API
import { ref, onMounted, watch, reactive } from "vue";
// 引入 THREE.js 3D 库
import * as THREE from "three";
// 这些是3D 场景基础配置
import scene from "@/three/scene";//场景
import camera from "@/three/camera";//相机
import axesHelper from "@/three/axesHelper";//坐标轴
import gui from "@/three/gui";//调试面板
import renderer from "@/three/renderer";//渲染器
import controls from "@/three/controls";//轨道控制器

import animate from "@/three/animate";//动画
import createMesh from "@/three/createMesh";//创建基础网格
import "@/three/init";//初始化场景
import AlarmSprite from "@/three/Sprite/alarmSprite";//报警精灵
import LightWall from "@/three/mesh/lightWall";//光墙
import Flyline from "@/three/mesh/flyLine";//飞线
import LightRander from "@/three/mesh/lightRander";//光线渲染
import eventBus from "@/utils/eventBus";//事件总线
import gsap from 'gsap';//动画库
import Rain from "@/three/Sprite/water";
import { addUpdate } from "@/three/animate.js"
// 接收父组件数据
const props = defineProps(["dataList"]);
// 存储所有 3D 物体（预警点、光墙、飞线）
const meshList = reactive([]);
let isRain = ref(false);

let mapFn = {
  火警: (position, index) => {
    // const lightWall = new LightWall(1, 2, position);
    // lightWall.eventListIndex = index;
    // scene.add(lightWall.mesh);
    // meshList.push(lightWall);
  },
  治安: (position, index) => {
    // const lightWall = new Flyline(position);
    // lightWall.eventListIndex = index;
    // scene.add(lightWall.mesh);
    // meshList.push(lightWall);
  },
  电力: (position, index) => {
    // const lightWall = new LightRander(2, position);
    // lightWall.eventListIndex = index;
    // scene.add(lightWall.mesh);
    // meshList.push(lightWall);
  },
};

eventBus.on("handleClick", (data) => {
  meshList.forEach((item) => {
    if (item.eventListIndex === data.index) {
      item.mesh.visible = true;
      const targetPosition = item.mesh.position;
      
      // 保存当前相机位置
      const currentPosition = camera.position.clone();
      
      gsap.to(controls.target, {
        duration: 1,
        x: targetPosition.x,
        y: 0,
        z: targetPosition.z,
        ease: "power2.out",
        onUpdate: () => {
          // 在更新时保持相机位置不变
          camera.position.copy(currentPosition);
          controls.update();
        }
      });
        
    } else {
      item.mesh.visible = false;
    }
  });
});

watch(
  () => props.dataList,

  (val) => {
    meshList.forEach((item) => {
      item.remove();
    });
    val.forEach((item, i) => {
 // ✅ 新代码（正确，让点落在城市范围内）
const position = {
  x: item.position.x / 10,  // 把 5-50 映射到 0.5-5，适配城市大小
  z: item.position.y / 10,  // Mock y → Three.js z
};
      const alarmSPrite = new AlarmSprite(item.name, position);
      alarmSPrite.onClick(() => {
        eventBus.emit("alarmClick", { name: item.name, index: i });
      });
      alarmSPrite.eventListIndex = i;
      meshList.push(alarmSPrite);
      scene.add(alarmSPrite.mesh);
      if (mapFn[item.name]) {
        mapFn[item.name](position, i);
      }
    });
  }
);

// 场景元素div
let sceneDiv = ref(null);
scene.add(camera);
scene.add(axesHelper);
// createMesh();

// const tick = () => {
//   renderer.render(scene, camera);
//   requestAnimationFrame(tick);
// };

onMounted(() => {
  const progressBar = document.getElementById("per");
  createMesh(progressBar);
  sceneDiv.value.appendChild(renderer.domElement);
  // tick();
  animate();
  // 鼠标单击id为download的HTML元素，threejs渲染结果以图片形式下载到本地
  const downloadBtn = document.getElementById('download');
  let rain = null;
  if (downloadBtn) { 
downloadBtn.addEventListener('click', function () {
  // 先手动渲染一帧保证画面有内容
  renderer.render(scene, camera);
    // 创建一个超链接元素，用来下载保存数据的文件
    const link = document.createElement('a');
    // 通过超链接herf属性，设置要保存到文件中的数据
    const canvas = renderer.domElement; //获取canvas对象
    link.href = canvas.toDataURL("image/png");
    link.download = 'threejs.png'; //下载文件名
    link.click(); //js代码触发超链接元素a的鼠标点击事件，开始下载文件到本地
})
  }

   const  switchWeatherBtn = document.getElementById('switchWeather');
  
  if (switchWeatherBtn) {
  switchWeatherBtn.addEventListener('click', function () {
    
    isRain.value = !isRain.value;
    
     // 创建雨
    if (isRain.value && !rain) {
      
     rain = new Rain()
    scene.add(rain.group)
    // 把雨滴动画加入全局循环（🔥 不会冲突！）
    addUpdate((delta) => {
      if (rain) rain.update(delta)
    })
  
    } else if (!isRain.value && rain) {
      rain.remove()
         scene.remove(rain.group);
      rain = null
      
    }
   

})
  }
 
});
</script>
<style scoped lang="scss">
.scene {
  width: 100vw;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 100;
}
.tool {
  position: fixed;
  top: 10px;
  left: 100px;
  z-index: 101;
  background-color: rgba(255, 255, 255, 0.8);
  padding: 10px;
  border-radius: 5px;
}
 /* 进度条css样式 */
        #container {
            position: absolute;
            width: 400px;
            height: 16px;
            top: 50%;
            left: 50%;
            margin-left: -200px;
            margin-top: -8px;
            border-radius: 8px;
            border: 1px solid #009999;
            overflow: hidden;
        }
        #per {
            height: 100%;
            width: 0px;
            background: #00ffff;
            color: #00ffff;
            line-height: 15px;
        }
</style>
