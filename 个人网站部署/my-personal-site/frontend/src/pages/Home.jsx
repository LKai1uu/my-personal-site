import { useState, useEffect } from 'react';

export default function Home() {
  const [systemInfo, setSystemInfo] = useState(null);
  
  // 调用免费后端接口
  useEffect(() => {
    fetch(import.meta.env.VITE_API_BASE_URL + '/api/info')
      .then(res => res.json())
      .then(data => setSystemInfo(data))
      .catch(err => console.log('接口调用测试（无后端时可忽略）：', err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
      <div className="flex flex-col md:flex-row items-center gap-12">
        {/* 左侧文字 */}
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            欢迎来到我的个人主页
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            这是一套基于2026年主流技术栈构建的个人系统，<span className="text-primary font-semibold">零成本部署</span>，操作简便、界面新颖，支持公网访问。
          </p>
          {/* 后端接口数据展示 */}
          {systemInfo && (
            <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
              <p className="text-sm text-gray-500">系统信息（来自免费后端）：</p>
              <p className="text-gray-700">{systemInfo.name} | {systemInfo.tech}</p>
            </div>
          )}
          <button className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors shadow-lg">
            了解更多
          </button>
        </div>
        {/* 右侧卡片 - 视觉特色 */}
        <div className="md:w-1/2 grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-xl p-6 hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-2 text-primary">零成本</h3>
            <p>无需服务器/域名费用</p>
          </div>
          <div className="bg-white rounded-xl shadow-xl p-6 hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-2 text-primary">易部署</h3>
            <p>网页点击即可完成部署</p>
          </div>
          <div className="bg-white rounded-xl shadow-xl p-6 hover:scale-105 transition-transform col-span-2">
            <h3 className="text-xl font-semibold mb-2 text-primary">响应式设计</h3>
            <p>适配手机、平板、电脑等所有设备</p>
          </div>
        </div>
      </div>
    </div>
  );
}