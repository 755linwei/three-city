位置调整估算模型大概长宽4左右；


Three.js 中 CubeTextureLoader 加载天空盒（Skybox）6 个面的标准顺序为：
[ px, nx, py, ny, pz, nz ]Three.js
一、详细对应（方向、名称、含义）
表格
数组索引	标识	英文	中文含义
0	px	positive X	右 (Right)
1	nx	negative X	左 (Left)
2	py	positive Y	上 (Top)
3	ny	negative Y	下 (Bottom)
4	pz	positive Z	前 (Front)
5	nz	negative Z	后 (Back)
二、代码示例
javascript
运行
const loader = new THREE.CubeTextureLoader();
loader.setPath('textures/skybox/');

// 严格按顺序传入6张图
const cubeTexture = loader.load([
  'px.jpg', // 右 (+X)
  'nx.jpg', // 左 (-X)
  'py.jpg', // 上 (+Y)
  'ny.jpg', // 下 (-Y)
  'pz.jpg', // 前 (+Z)
  'nz.jpg'  // 后 (-Z)
]);

scene.background = cubeTexture;
三、重要注意
坐标系约定：WebGL/Three.js 是右手坐标系，而 Cubemap 传统是左手系。
X 轴翻转：Three.js 内部会自动把 px ↔ nx 交换。
→ 你按 px, nx, py, ny, pz, nz 传即可，不用手动交换。
四、常见命名习惯
素材网站常用命名（直接对应顺序）：
posx.jpg, negx.jpg, posy.jpg, negy.jpg, posz.jpg, negz.jpg
right.jpg, left.jpg, top.jpg, bottom.jpg, front.jpg, back.jpg