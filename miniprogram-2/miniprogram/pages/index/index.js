// pages/index/index.js
const app = getApp()

Page({
  data: {
    // 1. 轮播图数据 (保留你自己的本地图片配置)
    bannerList: [
      { id: 1, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner1.jpg?sign=8743ecbb05d5d097500795a2a047042a&t=1771032931' },
      { id: 2, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner2.jpg?sign=d54392f88e77400b3f8207786b7e746a&t=1771032942' },
      { id: 3, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner9.jpg?sign=66fb48ff8b71c3b9ab3536eb82ce14e1&t=1771032951' },
      { id: 4, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner4.png?sign=45de8c86eb4d0918cd0849e210469757&t=1771032963' },
      { id: 5, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner5.jpg?sign=829b9eec9a4630df184adc0a0b99e27f&t=1771032970' },
      { id: 6, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner6.jpg?sign=87f6dc779939c42dde21e3c33aa2184d&t=1771032978' },
      { id: 7, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner7.jpg?sign=aa2337fa4bab48b55090e5600f59a627&t=1771032987' },
      { id: 8, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner8.jpg?sign=2616ca2d2cc74dfbccc5fb2b582d5bd8&t=1771032994' },
    ],

    // 2. 景点VR数据 (虽然首页变成了看板，但数据建议保留，以后可以做专门的列表页)
    scenicList: [] 
  },

  onLoad() {
    this.getData();
  },

  // --- 👇👇👇 新增：对应新界面的三个核心按钮跳转 👇👇👇 ---

  // 1. 点击“VR全景游览” (左侧大黄块)
  scrollToVR() {
    // 这里我们直接打开“鄂豫皖苏区首府革命博物馆”作为主打体验
    // 你也可以换成你 scenicList 里的其他链接
    //const mainVR = 'https://www.720yun.com/t/c5vku7qwd2h';
    
    wx.navigateTo({
      url: '/pages/vr_list/vr_list'
    })
    
    // 或者：如果你想提示用户
    // wx.showToast({ title: '即将进入VR世界', icon: 'none' })
  },

  // 2. 点击“红色预订” (右上橙色块)
  goToStore() {
    wx.navigateTo({
      url: '/pages/store/store'
    })
  },

  // 3. 点击“AI导游” (右下粉色块)
  goToAI() {
    wx.switchTab({
      url: '/pages/ai_chat/ai_chat'
    })
  },
  // 4.搜索框
  onSearchInput(e) {
    const query = e.detail.value; // 获取用户输入的字
    
    if (!query) {
      wx.showToast({ title: '请输入内容', icon: 'none' });
      return;
    }

    // 1. 把问题存入本地缓存，相当于“传话”给AI页面
    wx.setStorageSync('ai_question', query);

    // 2. 跳转到 AI 导游 Tab 页
    wx.switchTab({
      url: '/pages/ai_chat/ai_chat'
    });
  },

  // --- 👆👆👆 新增结束 👆👆👆 ---

  // 加载数据的逻辑 (保留不动，防止报错)
  getData() {
    const db = wx.cloud.database();
    db.collection('scenic_spots').get().then(res => {
      if (res.data.length > 0) {
        this.setData({ scenicList: res.data });
      } else {
        this.useMockData();
      }
    }).catch(err => {
      // console.error("数据库还没建好，使用模拟数据", err); // 可以注释掉报错，清静一点
      this.useMockData();
    });
  },

  // 模拟数据 (保留你的详细数据)
  useMockData() {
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
    })
  },

  // 保留 helper 函数，也许以后还会用
  goVR(e) {
    const url = e.currentTarget.dataset.url;
    wx.navigateTo({
      url: `/pages/vr_view/vr_view?url=${encodeURIComponent(url)}`
    })
  }
})