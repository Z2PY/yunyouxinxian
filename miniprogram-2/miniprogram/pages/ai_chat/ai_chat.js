// pages/ai_chat/ai_chat.js
const app = getApp();

Page({
  data: {
    inputVal: '',
    isLoading: false,
    scrollTarget: '', // 用于滚动定位
    // 1. 设置 AI 导游的头像 (机器人图标)
    aiAvatar: 'https://cdn-icons-png.flaticon.com/512/4712/4712109.png', 
    
    // 2. 设置 游客用户的头像 (通用人头图标)
    userAvatar: 'https://cdn-icons-png.flaticon.com/512/1077/1077114.png',
    msgList: [
      {
        role: 'ai',
        content: '您好！我是新县文旅智能助手。想了解红色景点、订酒店还是找美食？请随时问我！'
      }
    ]
  },

  //onLoad() {
    // 简单获取用户信息(实际项目中可以使用 wx.getUserProfile)
    //this.setData({
      //userAvatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwBHJrRn5kXsxPW8IqZ62M2F9NY6_default_avatar.png' // 微信默认灰头
    //})
  //},

  // 监听输入
  onInput(e) {
    this.setData({ inputVal: e.detail.value });
  },

  // 发送消息核心逻辑
  sendMsg() {
    const content = this.data.inputVal.trim();
    if (!content) return;
    if (this.data.isLoading) return;

    // 1. 将用户消息推入列表
    const userMsg = { role: 'user', content: content };
    const newMsgList = [...this.data.msgList, userMsg];

    this.setData({
      msgList: newMsgList,
      inputVal: '', // 清空输入框
      isLoading: true,
      scrollTarget: `msg-${newMsgList.length - 1}` // 滚动到底部
    });

    // 2. 调用云函数 askAI
    wx.cloud.callFunction({
      name: 'askAI',
      data: {
        question: content
      }
    }).then(res => {
      // 成功回调
      console.log('云函数返回:', res);
      const replyContent = res.result.reply;

      const aiMsg = { role: 'ai', content: replyContent };
      const updatedList = [...this.data.msgList, aiMsg];

      this.setData({
        msgList: updatedList,
        isLoading: false,
        scrollTarget: `msg-${updatedList.length - 1}` // 再次滚动到底部
      });

    }).catch(err => {
      // 失败回调
      console.error('云函数调用失败:', err);
      const errorMsg = { role: 'ai', content: '网络开小差了，请稍后再试 T_T' };
      
      this.setData({
        msgList: [...this.data.msgList, errorMsg],
        isLoading: false
      });
    });
  }
});