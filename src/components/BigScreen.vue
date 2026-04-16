<template>
  <div id="bigScreen">
    <div class="header">智慧城市管理平台</div>
   
    <div class="main">
     <div class="column">
				<div class="panel bar2">
					<h2>柱形图</h2>
					 <v-chart 
      ref="chart1" 
      :option="chartOption1" class="v-chart"
     
    />

					<div class="panel-footer"></div>

				</div>
				<div class="panel line2">
					<h2>折线图</h2>
				 <v-chart 
      ref="chart2" 
      :option="chartOption2"  class="v-chart"
     
    />
					<div class="panel-footer"></div>

				</div>
				<div class="panel pie2">
					<h2>扇形图</h2>
					 <v-chart 
      ref="chart3" 
      :option="chartOption3" class="v-chart"
      
    />
					<div class="panel-footer"></div>

					</div>
					</div>
      <div class="right">
        <div class="cityEvent list">
          <h3>
            <span>事件列表</span>
          </h3>
          <ul>
            <li v-for="(item, i) in props.dataList" :key="i" :class="{ active: activeIndex === i }" @click="handleClick(item, i)">
              <h1>
                <div>
                  <img class="icon" :src="imgs[item.name]" />
                  <span> {{ item.name }} </span>
                </div>
                <span class="time"> {{ item.time }} </span>
              </h1>
              <p>{{ item.type }}</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import eventBus from "@/utils/eventBus";
import { ref } from "vue";
import * as echarts from 'echarts'
import ECharts from 'vue-echarts';

// 2. 注册图表组件
const VChart = ECharts;
var myColor = ["#1089E7", "#F57474", "#56D0E3", "#F8B448", "#8B78F6"];
const props = defineProps({
  dataInfo: {
    type: Object,
    required: true,
  },
  dataList: {
    type: Array,
    required: true,
  },
});
const toFixInt = (num) => {
  return parseInt(num.toFixed(0));
};
// const imgs = {
//   电力: require("@/assets/bg/dianli.svg"),
//   火警: require("@/assets/bg/fire.svg"),
//   治安: require("@/assets/bg/jingcha.svg"),
// };
// Vue3 + Vite 正确写法
const imgs = {
  电力: new URL('../assets/bg/dianli.svg', import.meta.url).href,
  火警: new URL('../assets/bg/fire.svg', import.meta.url).href,
  治安: new URL('../assets/bg/jingcha.svg', import.meta.url).href,
};
let activeIndex = ref(0);
eventBus.on("alarmClick", (data) => {
  activeIndex.value = data.index;
});
const handleClick = (item, i) => {
  activeIndex.value = i;
  eventBus.emit("handleClick", { name: item.name, index: i });
};
var chartOption1 = {
		grid: {
			left: '15%',
			top: '10%',
			bottom: '8%',
		},
		xAxis: {
			show: false,
			// 不显示X轴
			type: 'value',
			boundaryGap: [0, 0.01]
		},
		yAxis: [{
				type: 'category',
				data: ['html', 'css', 'js', 'vue', 'echarts'],
				inverse: true,
				axisLine: {
					show: false
				},
				axisTick: {
					show: false
					//刻度标签
				},
				axisLabel: {
					color: '#fff'
				}
			},
			{
				show: true,
				data: [702, 350, 610, 793, 664],
				inverse: true,
				axisLine: {
					show: false
				},
				axisTick: {
					show: false
					//刻度标签
				},
				axisLabel: {
					textStyle: {
						fontSize: 12,
						color: '#fff'
					}
				}
			}
		],
		series: [{
				name: '技能',
				type: 'bar',
				data: [70, 34, 60, 78, 69],
				yAxisIndex: 0,
				itemStyle: {
					normal: {
						barBorderRadius: 20,
						color: function(params) {
							return myColor[params.dataIndex];


						}
					}
				},
				// 柱子之间的距离
				barCategoryGap: 50,
				//柱子的宽度
				barWidth: 10,
				label: {
					normal: {
						show: true,
						position: 'inside',
						formatter: '{c}%'
					}
				},
			},
			{
				name: '外围框',
				type: 'bar',
				barCategoryGap: 50,
				barWidth: 15,
				yAxisIndex: 1,
				itemStyle: {
					color: 'none',
					borderColor: '#00c1de',
					borderWidth: 3,
					barBorderRadius: 15
				},
				data: [100, 100, 100, 100, 100],

			}

		]
};
var chartOption2 = {
		tooltip: {
			trigger: 'axis',
		},
		legend: {
			top: '0%',
			textStyle: {
				color: 'rgba(255,255,255,0.5)',
				fontSize: '12'
			}
		},
		grid: {
			left: '10',
			right: '10',
			bottom: '10',
			top: '30',
			containLabel: true
		},
		xAxis: [{
			type: 'category',
			boundaryGap: false,
			data: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14",
				"15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "26", "28",
				"29", "30"
			],
			axisLabel: {
				textStyle: {
					color: "rgba(255,255,255,.6)",
					fontSize: 12
				}
			},
			axisLine: {
				lineStyle: {
					color: "rgba(255,255,255,.2)"
				}
			},
		}],
		yAxis: [{
			type: 'value',
			axisTick: {
				show: false
			},
			axisLine: {
				lineStyle: {
					color: "rgba(255,255,255,.1)"
				}
			},
			axisLabel: {
				textStyle: {
					color: "rgba(255,255,255,.6)",
					fontSize: 12
				}
			},
			// 修改分割线的颜色
			splitLine: {
				lineStyle: {
					color: "rgba(255,255,255,.1)",

				}
			}
		}],
		series: [{
				name: '第一组',
				type: 'line',

				areaStyle: {
					// 填充颜色
					color: new echarts.graphic.LinearGradient(
						0,
						0,
						0,
						1,
						[{
								offset: 0,
								color: "rgba(1, 132, 213, 0.4)" // 渐变色的起始颜色
							},
							{
								offset: 1,
								color: "rgba(1, 132, 213, 0.1)" // 渐变线的结束颜色
							}
						],
						false
					),
					shadowColor: "rgba(0, 0, 0, 0.1)"
				},
				symbol: 'circle',
				symbolSize: 8,
				data: [30, 40, 30, 40, 30, 40, 30, 60, 20, 40, 30, 40, 30, 40, 30, 40, 30, 60, 20, 40, 30,
					40, 30, 40, 30, 40, 20, 60, 50, 40
				],
				smooth: true,
				itemStyle: {
					color: '#00d887',
					borderColor: "rgba(221, 220, 107, .1)",
					borderWidth: 12
				},
				showSymbol: false,
				lineStyle: {
					color: "#0184d5",
					width: 2
				}
			},
			{
				name: '第二组',
				type: 'line',

				areaStyle: {
					normal: {
						color: new echarts.graphic.LinearGradient(
							0,
							0,
							0,
							1,
							[{
									offset: 0,
									color: "rgba(0, 216, 135, 0.4)"
								},
								{
									offset: 0.8,
									color: "rgba(0, 216, 135, 0.1)"
								}
							],
							false
						),
						shadowColor: "rgba(0, 0, 0, 0.1)"
					}
				},
				symbol: "circle",
				symbolSize: 8,
				itemStyle: {
					color: "skyblue",
					borderColor: "rgba(221, 220, 107, .1)",
					borderWidth: 12
				},
				// 开始不显示拐点， 鼠标经过显示
				showSymbol: false,
				data: [130, 10, 20, 40, 30, 40, 80, 60, 20, 40, 90, 40, 20, 140, 30, 40, 130, 20, 20, 40,
					80, 70, 30, 40, 30, 120, 20, 99, 50, 20
				],
				smooth: true,
				lineStyle: {
					color: "red",
					width: 2
				}
			},
		]
	};
 var chartOption3 =  {

		tooltip: {
			trigger: 'item',
			formatter: '{a} <br/>{b} : {c} ({d}%)'
		},
		color: ['#006cff', '#60cda0', '#ed8884', '#ff9f7f', '#0096ff', '#9fe6b8', '#32c5e9', '#1d9dff'],
		legend: {
			
			bottom:'0%',
			itemHeight: 10,
			itemWidth: 10,
			textStyle: {
				color: "rgba(255,255,255,.5)",
				fontSize: "12"
			}
		},

		series: [

			{
				name: '地区分布',
				type: 'pie',
				radius: [20, 80],
				center: ['50%', '50%'],
				roseType: 'radius',
				label: {
					fontSize: 10
				},
				data: [{
						value: 20,
						name: '云南'
					},
					{
						value: 26,
						name: '北京'
					},
					{
						value: 24,
						name: '山东'
					},
					{
						value: 25,
						name: '河北'
					},
					{
						value: 20,
						name: '江苏'
					},
					{
						value: 25,
						name: '浙江'
					},
					{
						value: 30,
						name: '四川'
					},
					{
						value: 42,
						name: '湖北'
					}
				],
				labelLine:{
					length:6,
					length2:2
					
				}
			}
		]
	};
  
</script>



<style scoped>
#bigScreen {
  width: 100vw;
  height: 100vh;
  position: fixed;
  z-index: 100;

  left: 0;
  top: 0;
  pointer-events: none;
  display: flex;
  flex-direction: column;
}

.header {
  width: 1920px;
  height: 100px;
  background-image: url(@/assets/bg/title.png);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  text-align: center;
  color: rgb(226, 226, 255);
  font-size: 0.4rem;
}

.main {
  flex: 1;
  display: flex;
  justify-content: space-between;
}

/*.left {
  width: 4rem;
  /* background-color: rgb(255,255,255,0.5);
  background-image: url(@/assets/bg/line_img.png);
  background-repeat: no-repeat;
  background-size: contain;
  background-position: right center;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.4rem 0;
} */
.column {
  max-width: 10rem;
}
.column .panel {
  position: relative;
  height: 3.875rem;
  padding: 0 0.1875rem 0.5rem;
  margin-bottom: 0.1875rem;
  border: 1px solid rgba(25, 186, 139, 0.17);
  background: url(@/assets/images/line1.png) rgba(255, 255, 255, 0.04);
}
/* 父面板固定结构 */
.panel {
  width: 8rem;
  height: 32vh;
  min-height: 200px; /* 保底高度 */
  display: flex;
  flex-direction: column;
}
.panel h2 {
  height: 30px; /* 标题固定高度 */
  margin: 0;
  color: #fff;
}
.panel .v-chart {
  flex: 1; /* 占满剩余空间 */
}
.column .panel::before {
  position: absolute;
  top: 0;
  left: 0;
  width: 10px;
  height: 10px;
  border-left: 2px solid #02A6B5;
  border-top: 2px solid #02A6B5;
  content: "";
}
.column .panel::after {
  position: absolute;
  top: 0;
  right: 0;
  width: 10px;
  height: 10px;
  border-right: 2px solid #02A6B5;
  border-top: 2px solid #02A6B5;
  content: "";
}
.column .panel h2 {
  height: 0.6rem;
  color: #fff;
  line-height: 0.6rem;
  text-align: center;
  font-size: 0.25rem;
  font-weight: 400;
}
.column .panel h2 a {
  color: #fff;
  text-decoration: none;
  margin: 0 0.125rem;
}
/* .column .panel .chart {
  width: 8rem; height: 32vh
} */
.right {
  width: 4rem;
  /* background-color: rgb(255,255,255,0.5); */
  background-image: url(@/assets/bg/line_img.png);
  background-repeat: no-repeat;
  background-size: contain;
  background-position: left center;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.4rem 0;
}

.cityEvent {
  position: relative;
  width: 3.5rem;
  /* height: 3rem; */
  margin-bottom: 0.5rem;
  background-image: url(@/assets/bg/bg_img03.png);
  background-repeat: repeat;
}

.cityEvent::before {
  width: 0.4rem;
  height: 0.4rem;
  position: absolute;
  left: 0;
  top: 0;
  border-top: 4px solid rgb(34, 133, 247);
  border-left: 4px solid rgb(34, 133, 247);
  content: "";
  display: block;
}

.cityEvent::after {
  width: 0.4rem;
  height: 0.4rem;
  position: absolute;
  right: 0;
  top: 0;
  border-top: 4px solid rgb(34, 133, 247);
  border-right: 4px solid rgb(34, 133, 247);
  content: "";
  display: block;
}
.footerBorder {
  position: absolute;
  bottom: 0;
  bottom: 0;
  width: 3.5rem;
  height: 0.4rem;
}
.footerBorder::before {
  width: 0.4rem;
  height: 0.4rem;
  position: absolute;
  left: 0;
  top: 0;
  border-bottom: 4px solid rgb(34, 133, 247);
  border-left: 4px solid rgb(34, 133, 247);
  content: "";
  display: block;
}

.footerBorder::after {
  width: 0.4rem;
  height: 0.4rem;
  position: absolute;
  right: 0;
  top: 0;
  border-bottom: 4px solid rgb(34, 133, 247);
  border-right: 4px solid rgb(34, 133, 247);
  content: "";
  display: block;
}

.icon {
  width: 40px;
  height: 40px;
}

h1 {
  color: #fff;
  display: flex;
  align-items: center;
  padding: 0 0.3rem 0.3rem;
  justify-content: space-between;
  font-size: 14px;
}
h3 {
  color: #fff;
  display: flex;
  align-items: center;
  padding: 0.3rem 0.3rem;
}

h1 > div {
  display: flex;
  align-items: center;
}
h1 span.time {
  font-size: 0.2rem;
  font-weight: normal;
}

.cityEvent li > p {
  color: #eee;
  padding: 0rem 0.3rem 0.3rem;
}
.list h1 {
  padding: 0.1rem 0.3rem;
}
.cityEvent.list ul {
  pointer-events: auto;
  cursor: pointer;
  padding-left: 0;
}

.cityEvent li.active h1 {
  color: red;
}
.cityEvent li.active p {
  color: red;
}

ul,
li {
  list-style: none;
}

</style>
