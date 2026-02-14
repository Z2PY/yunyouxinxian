// pages/profile/profile.js
const app = getApp();

Page({
  data: {
    isLogin: false,
    currentTab: 0,
    userInfo: {
      nickName: '新县游客',
      avatar: ''
    }
  },

  onLoad() {
    // 检查是否有本地缓存的用户信息
    const user = wx.getStorageSync('userInfo');
    if (user) {
      this.setData({ isLogin: true, userInfo: user });
    }
  },

  // 切换 Tab
  switchTab(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({ currentTab: index });
  },

  // 处理登录/退出
  handleLogin() {
    if (this.data.isLogin) {
      // 退出逻辑
      wx.showModal({
        title: '提示',
        content: '确定要退出登录吗？',
        success: (res) => {
          if (res.confirm) {
            this.setData({ isLogin: false, userInfo: {} });
            wx.removeStorageSync('userInfo');
          }
        }
      })
    } else {
      // 登录逻辑 (这里用 getUserProfile)
      wx.getUserProfile({
        desc: '用于完善会员资料',
        success: (res) => {
          this.setData({
            isLogin: true,
            userInfo: res.userInfo
          });
          wx.setStorageSync('userInfo', res.userInfo);
        },
        fail: () => {
          // 如果用户拒绝，也可以用个假数据演示
          const mockUser = {
            nickName: '云上新县会员',
            avatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwBHJrRn5kXsxPW8IqZ62M2F9NY6_default_avatar.png'
          };
          this.setData({ isLogin: true, userInfo: mockUser });
          wx.setStorageSync('userInfo', mockUser);
        }
      })
    }
  },

  // 跳转到反馈页面
  goToFeedback() {
    wx.switchTab({
      url: '/pages/feedback/feedback'
    })
  }
})