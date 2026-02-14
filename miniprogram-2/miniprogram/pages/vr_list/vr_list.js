// pages/vr_list/vr_list.js
const app = getApp()

Page({
  data: {
    bannerList: [
      { id: 1, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner1.jpg?sign=123284d639b93539eeab9c41a3ba8cba&t=1771032642' },
      { id: 2, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner2.jpg?sign=55b8b92210fa76c597bf6de4b389de92&t=1771032653' },
      { id: 3, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner9.jpg?sign=fce3ca412ae7b6c5c747e6bec65693d2&t=1771032666' },
      { id: 4, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner4.png?sign=11f79578dd9b05998025249959981c30&t=1771032674' },
      { id: 5, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner5.jpg?sign=eeb90ac46dd021d0465be39ba4aa6dba&t=1771032686' },
      { id: 6, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner6.jpg?sign=c0a2417e42cf1de1fd00ae6a4c7b3402&t=1771032697' },
      { id: 7, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner7.jpg?sign=ea5bf8cf6bea8716fcfb7d8857a13481&t=1771032705' },
      { id: 8, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner8.jpg?sign=44b8f13842d65fc01ef6221a8d8db61b&t=1771032713' },
    ],
    scenicList: []
  },
  onLoad() {
    this.getData();
  },
  getData() {
    // 优先从云数据库获取
    const db = wx.cloud.database();
    db.collection('scenic_spots').get().then(res => {
      if (res.data.length > 0) {
        this.setData({ scenicList: res.data });
      } else {
        this.useMockData();
      }
    }).catch(err => {
      console.error("数据库报错，使用模拟数据", err);
      this.useMockData();
    });
  },
  useMockData() {
    // 这里是你之前完整的模拟数据
    this.setData({
      scenicList: [
        {
          id: 1,
          name: '鄂豫皖苏区首府革命博物馆',
          desc: '国家一级博物馆，红色基因库',
          cover: 'https://bkimg.cdn.bcebos.com/pic/b21c8701a18b87d6277f851de6403f381f30e92457d2?x-bce-process=image/format,f_auto/watermark,image_d2F0ZXIvYmFpa2UyNzI,g_7,xp_5,yp_5,P_20/resize,m_lfit,limit_1,h_1080',
          vr_url: 'https://www.720yun.com/t/c5vku7qwd2h'
        },
        {
          id: 2,
          name: '许世友将军故里',
          desc: '充满传奇色彩的将军故乡',
          cover: 'https://img.henan.gov.cn/567ab10edb4f73cb75d0669b048482fb?p=0',
          vr_url: 'https://www.720yun.com/t/50fjesufsy7'
        },
        {
          id: 3,
          name: '鄂豫皖苏区首府烈士陵园',
          desc: '缅怀先烈，传承红色精神',
          cover: 'https://bkimg.cdn.bcebos.com/pic/6d81800a19d8bc3eb135d6872ddcb11ea8d3fd1fef7c?x-bce-process=image/format,f_auto/quality,Q_70/resize,m_lfit,limit_1,w_536',
          vr_url: 'https://www.720yun.com/t/4dvktl2yg29'
        },
        {
          id: 4,
          name: '刘邓大军千里跃进大别山纪念馆',
          desc: '重温历史，感受伟大的转折',
          cover: 'https://bkimg.cdn.bcebos.com/pic/10dfa9ec8a13632762d06c56e6dcb7ec08fa513d6900?x-bce-process=image/format,f_auto/quality,Q_70/resize,m_lfit,limit_1,w_536',
          vr_url: 'https://www.720yun.com/t/2evkceqy7pq'
        },
        {
          id: 5,
          name: '香山湖国家水利风景区',
          desc: '天然氧吧，生态画廊',
          cover: 'https://bkimg.cdn.bcebos.com/smart/0eb30f2442a7d933fb5767ddad4bd11372f001a4-bkimg-process,v_1,rw_372,rh_252,maxl_744?x-bce-process=image/format,f_auto',
          vr_url: 'https://www.720yun.com/t/d4vknwqqrpm'
        },
        {
          id: 6,
          name: '丁李湾风景区',
          desc: '豫南明珠，古色古香的古村落',
          cover: 'https://bkimg.cdn.bcebos.com/pic/7af40ad162d9f2d3572c243571bd9d13632763d06695?x-bce-process=image/format,f_auto/quality,Q_70/resize,m_lfit,limit_1,w_536',
          vr_url: 'https://www.720yun.com/t/72vkzqr772y'
        },
        {
          id: 7,
          name: '黄毛尖森林公园',
          desc: '大别山主峰之一，云海日出',
          cover: 'https://q1.itc.cn/q_70/images03/20240724/7da5028b038b4d56922d23b2adead4f7.jpeg',
          vr_url: 'https://www.720yun.com/t/8cvkz7de7db'
        },
        {
          id: 8,
          name: '金兰山国家森林公园',
          desc: '道教名山，三教合一圣地',
          cover: 'https://bkimg.cdn.bcebos.com/pic/58ee3d6d55fbb2fb43165516aa1237a4462309f77624?x-bce-process=image/format,f_auto/quality,Q_70/resize,m_lfit,limit_1,w_536',
          vr_url: 'https://www.720yun.com/t/bd6jeOwnkv6'
        }
      ]
    });
  },
  
  // 点击跳转到具体的VR观看页 (这个逻辑不变)
  goVR(e) {
    const url = e.currentTarget.dataset.url;
    wx.navigateTo({
      url: `/pages/vr_view/vr_view?url=${encodeURIComponent(url)}`
    })
  }
})