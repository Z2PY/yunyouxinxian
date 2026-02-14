// pages/store/store.js
Page({
  data: {
    currentTab: 'ticket', // 当前选中的 Tab
    
    // 👇👇👇 1. 定义当前显示的轮播图 (初始为空，onLoad里会赋值)
    currentBanners: [], 

    // 👇👇👇 2. 定义两套轮播图数据源 (请在这里换成你自己的图片路径)
    bannerSource: {
      ticket: [ // 红色演艺的轮播图
        { id: 1, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner1.jpg?sign=05eb8a6a6885f40eb5f67ac3c58991ea&t=1771032316' }, 
        { id: 2, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner2.jpg?sign=f7d19f702f173b3c96c9105b45d2203e&t=1771032331' },
        { id: 3, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner3.jpg?sign=f7c98166a3733237d0cbdf42ddfd50dd&t=1771032343' },
        { id: 4, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/banner4.png?sign=83cce92e11e2d1e34e5711894841cf91&t=1771032353' }
      ],
      hotel: [ // 主题民宿的轮播图
        { id: 1, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel_banner1.jpg?sign=156ec95dd42e30c309069df9c8cba4a6&t=1771032369' },
        { id: 2, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel_banner2.jpg?sign=ab6eca28c11c1b206d3f0fb59a241173&t=1771032380' },
        { id: 3, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel_banner3.jpg?sign=9ceb5bed099ca4a296699a26373a76f4&t=1771032389' },
        { id: 4, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel_banner4.jpg?sign=54072840c88a0687ed477356a4b05ca9&t=1771032402' },
        { id: 5, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel_banner5.jpg?sign=dec0085ad2c8ff09aeed4e4c2a73bdda&t=1771032416' },
        { id: 6, url: 'https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel_banner6.jpg?sign=4a7be99aca1d011982e237fa378ec634&t=1771032425' }
      ]
    },

    products: []
  },

  onLoad() {
    // 初始化：默认加载 ticket (门票) 的数据和轮播图
    this.switchContent('ticket');
  },

  // 点击 Tab 切换
  switchTab(e) {
    const type = e.currentTarget.dataset.type;
    // 调用封装好的切换函数
    this.switchContent(type);
  },

  // 👇👇👇 核心逻辑：同时切换商品和轮播图 👇👇👇
  switchContent(type) {
    this.setData({
      currentTab: type,
      // 这里的逻辑是：从 bannerSource 里取出对应 type 的数组，赋给 currentBanners
      currentBanners: this.data.bannerSource[type] 
    });
    
    this.loadData(type); // 加载商品列表
  },

  // 加载商品数据
  loadData(type) {
    const mockDB = {
      ticket: [
        {
          _id: '101',
          title: '红旗不倒大别山|大别山战将双场可选|双人入场券',
          price: 129, // 👈 补上了价格，否则界面是空的
          images: ['https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/store1.jpg?sign=099ab6fa8f1093e742dc47bc57bb92a7&t=1771032466'],
          tags: ['沉浸式', '红色经典'],
          // 👇 抖音口令
          douyinCode: '3- 【新年大促】红旗不倒大别山丨大别山战将双场可选丨双人入场券，仅售¥129，戳链接得团购优惠 https://v.douyin.com/H7CTCMPzv2M/'
        },
        {
          _id: '102',
          title: '红旗不倒大别山|大别山战将双场可选|2大1小入场券',
          price: 159,
          images: ['https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/store2.jpg?sign=93131af87fd8ded641e2afa30f5de9f8&t=1771032479'],
          tags: ['沉浸式', '红色经典解'],
          douyinCode: '3- 【新年大促】红旗不倒大别山丨大别山战将双场可选丨2大1小入场券，仅售¥159，戳链接得团购优惠 https://v.douyin.com/WfGu9ORd1o0/ 8@0.com :4pm'
        },
        {
          _id: '103',
          title: '红旗不倒大别山|大别山战将双场可选|儿童票',
          price: 29,
          images: ['https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/store3.jpg?sign=53bb8390f5b0e2ebe870b280d2bca0aa&t=1771032490'],
          tags: ['沉浸式', '红色经典解'],
          douyinCode: '4- 【新年大促】红旗不倒大别山丨大别山战将双场可选丨儿童票，仅售¥29，戳链接得团购优惠 https://v.douyin.com/8qQqFo8gu-Y/ 3@1.com :0pm'
        },
        {
          _id: '104',
          title: '红旗不倒大别山|大别山战将双场可选|1大1小入场券票',
          price: 89,
          images: ['https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/store4.jpg?sign=3dfd1f01d6739cbd1bb7bd54bd43b348&t=1771032499'],
          tags: ['沉浸式', '红色经典解'],
          douyinCode: '8- 【新年大促】红旗不倒大别山丨大别山战将双场可选丨1大1小入场券，仅售¥89，戳链接得团购优惠 https://v.douyin.com/xGFsXCAPjuA/ 3@9.com :7pm'
        },
        {
          _id: '105',
          title: '红旗不倒大别山|大别山战将双场可选|单人入场券票',
          price: 69,
          images: ['https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/store5.jpg?sign=275c21c29952d1c24a11aafda2b53f8e&t=1771032509'],
          tags: ['沉浸式', '红色经典解'],
          douyinCode: '3- 【新年大促】红旗不倒大别山丨大别山战将双场可选丨单人入场券，仅售¥69，戳链接得团购优惠 https://v.douyin.com/OKdWdTCLXpw/ 9@4.com :7pm'
        }
      ],
      hotel: [
        {
          _id: '201',
          title: '大别山露营公园|房车大/三床/一室一厅独栋别墅任选1晚+含双早',
          price: 219,
          images: ['https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel1.jpg?sign=d6ee2e8c8e19b65d933b42472a363576&t=1771032523'],
          tags: ['美丽风光', '风土人情','亲子'],
          douyinCode: '5- 【春节不加价】房车大/三床/一室一厅独栋别墅任选1晚+含双早，仅售¥219，戳链接得团购优惠 https://v.douyin.com/YdNU14kimns/ 1@5.com :1pm'
        },
        {
          _id: '202',
          title: '大别山露营公园|银杏树下豪华单/双2晚可拆分+含双人早餐',
          price: 299,
          images: ['https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel2.jpg?sign=703652a10ad817169345a4971116cf7f&t=1771032533'],
          tags: ['美丽风光', '风土人情','亲子'],
          douyinCode: '9- 【春节不加价】银杏树下豪华单/双2晚可拆分+含双人早餐，仅售¥299，戳链接得团购优惠 https://v.douyin.com/y34FSy777UE/ 9@2.com :9pm'
        },
        {
          _id: '203',
          title: '大别山露营公园|两室一厅独栋别墅1晚+含3人早餐',
          price: 299.1,
          images: ['https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel3.jpg?sign=4caee8e1d6b55fe95f157a85ba92cbe5&t=1771032545'],
          tags: ['美丽风光', '风土人情','亲子'],
          douyinCode: '9- 【春节不加价】两室一厅独栋别墅1晚+含3人早餐，仅售¥299.1，戳链接得团购优惠 https://v.douyin.com/fKhaxtjwIQw/ 7@8.com :4pm'
        },
        {
          _id: '204',
          title: '大别山露营公园|豪华木屋大床房(含早餐)',
          price: 218,
          images: ['https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel4.jpg?sign=8f6a1946f2d156dcffc8de2a0f68b7bf&t=1771032555'],
          tags: ['美丽风光', '风土人情','亲子'],
          douyinCode: '4- 【春节不加价】豪华木屋大床房（含早餐），仅售¥218，戳链接得团购优惠 https://v.douyin.com/oYLNLjhVaUU/ 7@7.com :3pm'
        },
        {
          _id: '205',
          title: '大别山露营公园|三角小木屋1晚+双人早餐',
          price: 189,
          images: ['https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel5.jpg?sign=bd6218aab52c61e67c45f5d6e2b1306c&t=1771032565'],
          tags: ['美丽风光', '风土人情','亲子'],
          douyinCode: '1- 【春节不加价】三角小木屋1晚+双人早餐，仅售¥189，戳链接得团购优惠 https://v.douyin.com/bbewzdTz8g4/ 1@2.com :7pm'
        },
        {
          _id: '206',
          title: '大别山露营公园|木屋双床房(含早餐)',
          price: 218,
          images: ['https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel6.jpg?sign=3d78706ae0d2d1108fa9921c567a8208&t=1771032574'],
          tags: ['美丽风光', '风土人情','亲子'],
          douyinCode: '9- 【新年特惠】木屋双床房（含早餐），仅售¥218，戳链接得团购优惠 https://v.douyin.com/FbmvMMi4sFk/ 1@8.com :2pm'
        },
        {
          _id: '207',
          title: '大别山露营公园|银杏树下豪华单/双任选1晚+双人早餐',
          price: 199,
          images: ['https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel7.jpg?sign=7c4e5eaddd5c1ea46cd95ac0e42576d9&t=1771032584'],
          tags: ['美丽风光', '风土人情','亲子'],
          douyinCode: '7- 【春节不加价】银杏树下豪华单/双任选1晚+双人早餐，仅售¥199，戳链接得团购优惠 https://v.douyin.com/wTp4GiRIc10/ 8@1.com :4pm'
        },
        {
          _id: '208',
          title: '大别山露营公园|银杏树下豪华套房1晚(单双可选)',
          price: 659,
          images: ['https://636c-cloud1-3gupp2qzcb8b872b-1397739317.tcb.qcloud.la/images/hotel8.jpg?sign=5e392d3b066a59bf50c1652a04363451&t=1771032596'],
          tags: ['美丽风光', '风土人情','亲子'],
          douyinCode: '9- 【新年特惠】-1晚含早-银杏树下豪华套房1晚（单双可选），仅售¥659，戳链接得团购优惠 https://v.douyin.com/bpBSH9Jg4LY/ 4@2.com :4pm'
        }
      ]
    };

    this.setData({ products: mockDB[type] });
  },

  // 点击购买
  buyProduct(e) {
    const id = e.currentTarget.dataset.id;
    const product = this.data.products.find(p => p._id === id);
    if (!product) return;

    const code = product.douyinCode;
    if (!code) {
      wx.showToast({ title: '暂无预订渠道', icon: 'none' });
      return;
    }

    wx.setClipboardData({
      data: code,
      success: () => {
        wx.hideToast();
        setTimeout(() => {
          wx.showModal({
            title: '预订提示',
            content: '优惠口令已复制！\n\n请打开【抖音APP】，系统会自动弹出下单页面。',
            showCancel: false,
            confirmText: '去打开抖音',
            confirmColor: '#d32f2f',
            success: () => {}
          });
        }, 1500); 
      }
    });
  }
})