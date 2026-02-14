// pages/feedback/feedback.js
Page({
  data: {
    inputValue: '',
    tempImage: '', 
    
    // 👇👇👇 新增的状态变量 👇👇👇
    replyId: null,      // 当前正在回复哪条帖子 (null代表在发新帖)
    placeholder: '分享你的想法...', // 输入框的提示文字
    inputFocus: false,  // 控制输入框是否自动聚焦
    // 👆👆👆 新增结束 👆👆👆

    postList: [
      {
        id: 1,
        nickname: '红色文化爱好者',
        avatar: 'https://img.icons8.com/color/96/user-male-circle--v1.png',
        time: '2024-01-15 10:30',
        content: '新设计的云上新县小程序真不错，VR体验很流畅！大家觉得怎么样？',
        images: ['https://oss.xinyang.gov.cn/xytyptfile/img/20250729/faa3c327f79142a8b72e2b1401e6807d.jpg'],
        commentCount: 3,
        likeCount: 24,
        isLiked: false, // 新增：是否已点赞
        comments: [
          { user: '旅游达人', text: '设计得很棒！细节很到位。' },
          { user: '新县老乡', text: '家乡的变化真大呀。' }
        ]
      },
      {
        id: 2,
        nickname: '旅游爱好者',
        avatar: 'https://img.icons8.com/color/96/user-female-circle--v1.png',
        time: '2024-01-14 16:45',
        content: '刚刚去打卡了许世友将军故里，风景太美了，分享给大家！',
        images: ['https://oss.xinyang.gov.cn/xytyptfile/img/20250729/5affe9f1e289460aa074dfffbb41a725.jpg'],
        commentCount: 1,
        likeCount: 12,
        isLiked: false, 
        comments: [
          { user: '游客A', text: '求攻略！' }
        ]
      }
    ]
  },

  onInput(e) {
    this.setData({ inputValue: e.detail.value });
  },

  chooseImage() {
    wx.chooseMedia({
      count: 1, 
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({ tempImage: res.tempFiles[0].tempFilePath })
      }
    })
  },

  deleteImage() {
    this.setData({ tempImage: '' });
  },

  // 👇👇👇 核心逻辑1：点赞功能 👇👇👇
  toggleLike(e) {
    const index = e.currentTarget.dataset.index; // 获取点击的是第几条
    const posts = this.data.postList;
    const post = posts[index];

    // 切换点赞状态
    if (post.isLiked) {
      post.likeCount--;
      post.isLiked = false;
    } else {
      post.likeCount++;
      post.isLiked = true;
    }

    // 1. 先准备好要修改的数据对象
    var upData = {};
    upData['postList[' + index + ']'] = post;

    // 2. 再提交更新
    this.setData(upData);
    
    // 震动反馈，体验更好
    wx.vibrateShort(); 
  },

  // 👇👇👇 核心逻辑2：点击评论图标，切换输入框模式 👇👇👇
  tapComment(e) {
    const id = e.currentTarget.dataset.id;
    const user = e.currentTarget.dataset.user;

    this.setData({
      replyId: id, // 标记正在回复这条帖子
      placeholder: `回复 @${user}：`, // 改变提示文字
      inputFocus: true, // 拉起键盘
      inputValue: '' // 清空之前的输入
    });
  },

  // 👇👇👇 核心逻辑3：点击空白处，取消回复模式 👇👇👇
  cancelReply() {
    if (this.data.replyId) {
      this.setData({
        replyId: null,
        placeholder: '分享你的想法...',
        inputFocus: false
      });
    }
  },

  // 👇👇👇 核心逻辑4：统一提交入口 (分流处理) 👇👇👇
  submit() {
    // 判断是“发帖”还是“评论”
    if (this.data.replyId) {
      this.sendComment();
    } else {
      this.sendPost();
    }
  },

  // A. 发送评论
  sendComment() {
    const text = this.data.inputValue.trim();
    if (!text) return wx.showToast({ title: '写点什么吧', icon: 'none' });

    // 找到正在回复的那条帖子
    const posts = this.data.postList;
    const targetIndex = posts.findIndex(p => p.id === this.data.replyId);
    
    if (targetIndex !== -1) {
      const newComment = {
        user: '我', // 实际应为当前用户名
        text: text
      };
      
      // 更新数据
      posts[targetIndex].comments.push(newComment);
      posts[targetIndex].commentCount++;

      this.setData({
        postList: posts,
        inputValue: '',
        replyId: null, // 发送完恢复成“发帖模式”
        placeholder: '分享你的想法...',
        inputFocus: false
      });
      wx.showToast({ title: '评论成功' });
    }
  },

  // B. 发送新帖 (原来的逻辑)
  sendPost() {
    const text = this.data.inputValue.trim();
    const img = this.data.tempImage;
    if (!text && !img) return wx.showToast({ title: '说点什么吧', icon: 'none' });

    wx.showLoading({ title: '发布中' });

    const newPost = {
      id: Date.now(),
      nickname: '我', 
      avatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwBHJrRn5kXsxPW8IqZ62M2F9NY6_default_avatar.png',
      time: '刚刚',
      content: text,
      images: img ? [img] : [], 
      commentCount: 0,
      likeCount: 0,
      isLiked: false,
      comments: []
    };

    setTimeout(() => {
      this.setData({
        postList: [newPost, ...this.data.postList],
        inputValue: '',
        tempImage: ''
      });
      wx.hideLoading();
      wx.showToast({ title: '发布成功' });
    }, 500);
  }
})