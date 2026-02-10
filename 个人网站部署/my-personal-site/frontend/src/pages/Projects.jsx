export default function Projects() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
      <h2 className="text-3xl font-bold mb-8 text-center">我的项目</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((item) => (
          <div key={item} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
            <div className="h-48 bg-gradient-to-r from-primary to-secondary"></div>
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">项目 {item}</h3>
              <p className="text-gray-600 mb-4">这是我的第 {item} 个项目，基于主流技术栈开发。</p>
              <a href="#" className="text-primary hover:underline">查看详情</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}