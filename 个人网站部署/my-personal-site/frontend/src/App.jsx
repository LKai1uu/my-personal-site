import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';

function App() {
  return (
    <Router>
      {/* 导航栏 - 简洁易用 */}
      <nav className="sticky top-0 bg-white/80 backdrop-blur-md shadow-sm py-4 px-6 md:px-12 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-primary">我的个人主页</Link>
          <div className="space-x-6">
            <Link to="/" className="hover:text-primary transition-colors">首页</Link>
            <Link to="/about" className="hover:text-primary transition-colors">关于我</Link>
            <Link to="/projects" className="hover:text-primary transition-colors">我的项目</Link>
          </div>
        </div>
      </nav>

      {/* 路由内容 */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>

      {/* 页脚 */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>© 2026 我的个人主页 | 基于React + Vite构建</p>
        </div>
      </footer>
    </Router>
  );
}

export default App;