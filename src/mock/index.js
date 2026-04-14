import Mock from 'mockjs'

// 拦截 城市概况接口
Mock.mock('http://127.0.0.1:4523/m1/5754800-5438030-default/api/smartcity/info', 'get', {
  code: 200,
  data: {
    iot: { name: '物联网设备', number: 1356, unit: '台' },
    event: { name: '今日事件', number: 89, unit: '件' },
    power: { name: '电力监测', number: 456, unit: '路' },
    test: { name: '系统负载', number: 78, unit: '%' }
  }
})

// 拦截 事件列表接口
Mock.mock('http://127.0.0.1:4523/m1/5754800-5438030-default/api/smartcity/list', 'get', {
  code: 200,
  "list|5-8": [
    {
      "name|1": ["火警", "治安", "电力"],
      "type": "城市异常预警",
      "time": "@datetime('HH:mm:ss')",
      "position": {
        "x": "@integer(10, 90)",
        "y": "@integer(10, 90)"
      }
    }
  ]
})