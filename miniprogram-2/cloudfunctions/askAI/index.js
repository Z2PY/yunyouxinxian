// cloudfunctions/askAI/index.js
const cloud = require('wx-server-sdk')
const axios = require('axios')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

// ---------------- 配置开始 (阿里云-通义千问版) ----------------

// 1. 设置 API 地址 
// 截图给的是 Base URL，我们需要在后面加上 /chat/completions 才能对话
const API_URL = "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions"; //deekseek:https://api.deepseek.com/chat/completions

// 2. 设置 API Key (去阿里云百炼后台复制 sk- 开头的 Key)
const API_KEY = "sk-a6995cf5fe40442eac4f626bdc2c29b7"; //deekseek:sk-e2f5f994ec5c48fa802633c1c6b42f9e

// ---------------- 配置结束 ----------------

exports.main = async (event, context) => {
  const { question } = event;

  const systemPrompt = `你是一个“云上新县”的小程序智能导游。
  你的职责是向游客介绍河南新县的红色旅游资源（如鄂豫皖苏区首府博物馆、许世友故里）、
  绿色生态景点（如金兰山、香山湖）以及当地特色美食（如新县板栗、淮南猪）。
  回答要热情、简洁，字数控制在150字以内。`;

  try {
    const response = await axios.post(API_URL, {
      // 3. 修改模型名称 (根据截图，使用 qwen-plus)
      model: "qwen-plus", 
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: question }
      ],
      temperature: 0.7,
      stream: false 
    }, {
      headers: { 
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      // 保持我们之前设置的60秒超时，防止网络开小差
      timeout: 60000 
    });

    return {
      success: true,
      reply: response.data.choices[0].message.content
    };

  } catch (error) {
    console.error("API调用出错:", error);
    return {
      success: true,
      reply: "抱歉，导游正在休息（Key配置错误或余额不足），请检查后台日志。"
    };
  }
}