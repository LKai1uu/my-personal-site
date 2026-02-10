export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
      <h2 className="text-3xl font-bold mb-8 text-center">关于我</h2>
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-3xl mx-auto">
        <p className="text-gray-700 mb-4">这是我的个人主页系统，基于2026年最新的前端技术栈开发：</p>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>React 18（最新稳定版）- 前端核心框架</li>
          <li>Vite 5 - 极速构建工具，比Webpack快10倍+</li>
          <li>Tailwind CSS 3 - 原子化CSS，快速实现新颖UI</li>
          <li>Node.js + Express - 轻量后端服务</li>
        </ul>
      </div>
    </div>
  );
}