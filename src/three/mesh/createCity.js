import * as THREE from 'three';
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import modifyCityMaterail from "../modify/modifyCityMaterail";
import scene from "../scene";
import AlarmSprite from './alarmSprite';
import Flyline from './flyLine';
import LightRander from './lightRander';
import LightWall from './lightWall';

export default function createCity(percentDiv) {
  const gltfLoader = new GLTFLoader();
  // const percentDiv = document.getElementById("per"); // 获取进度条元素
  gltfLoader.load("./models/city.glb",
    (gltf) => {
     // console.log('控制台查看gltf对象结构', gltf);
    console.log('场景3D模型树结构', gltf.scene);
    
    const cityMaterail = new THREE.MeshBasicMaterial({
          color: new THREE.Color(0x0c0e6f)
        })
    gltf.scene.traverse(item => {

      if (item.type == 'Mesh') {
                    console.log('模型节点',item);
            console.log('模型节点名字',item.name);
            console.log('gltf默认材质',item.material);
        item.material = cityMaterail
        // 这里传整个物体而不是材质
        modifyCityMaterail(item)
      }
    })

   

    scene.add(gltf.scene);
    // 添加飞线，先生成管道不考虑传值
    const flyLine = new Flyline()
    scene.add(flyLine.mesh)
 
    // 创建光墙
    const lightWall = new LightWall()
    scene.add(lightWall.mesh) 

    // 雷达
    const lightRander = new LightRander()
    scene.add(lightRander.mesh) 

    // 警告标识
    const alarmSprite = new AlarmSprite()
    scene.add(alarmSprite.mesh)

    alarmSprite.onClick(function (e) {
      console.log('警告');
      console.log(e);
    }) 
       // ✅ 强制延迟 0.8 秒再隐藏，保证你能看到进度条
      setTimeout(() => {
        if (percentDiv) {
          percentDiv.parentElement.style.display = "none";
        }
      }, 800);
  },function (xhr) {
    // 控制台查看加载进度xhr
    // 通过加载进度xhr可以控制前端进度条进度   
    const percent = xhr.loaded / xhr.total;
    // ✅ 关键修复：加载太快出现 Infinity，强制设为 100%
    // if (!isFinite(percent)) percent = 1;
    //  if (percent > 1) percent = 1;
    console.log('加载进度' + percent);
     
  // ✅ 必须加判断！！！
      if (percentDiv) {
        percentDiv.style.width = percent * 400 + "px";
        percentDiv.style.textIndent = percent * 400 + 5 + "px";
        percentDiv.innerHTML = Math.floor(percent * 100) + '%';
      }
});
}
