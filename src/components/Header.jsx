import { useState } from 'react'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      console.log('搜索产品:', searchQuery)
    }
  }

  const navItems = [
    { name: '首页', href: '/' },
    { 
      name: '关于我们', 
      href: '#', 
      children: [
        { name: '公司简介', href: '#about' },
        { name: '发展历程', href: '#history' },
        { name: '荣誉资质', href: '#honor' },
        { name: '企业文化', href: '#culture' },
      ]
    },
    { name: '新闻中心', href: '#news' },
    { 
      name: '产品中心', 
      href: '#', 
      children: [
        { name: '高压测试设备', href: '#product1' },
        { name: '继电保护设备', href: '#product2' },
        { name: '计量检测设备', href: '#product3' },
        { name: '自动化系统', href: '#product4' },
      ]
    },
    { name: '工程服务', href: '#service' },
    { 
      name: '服务体系', 
      href: '#', 
      children: [
        { name: '售后服务', href: '#after-sales' },
        { name: '技术支持', href: '#tech-support' },
        { name: '培训服务', href: '#training' },
      ]
    },
    { name: '联系我们', href: '#contact' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="bg-gray-700 text-white text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-end items-center">
          <span className="mr-4">中文版 | English</span>
          <a href="#" className="hover:text-accent transition-colors">手机站</a>
        </div>
      </div>
      
      <nav className="bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <a href="/" className="text-primary font-bold text-xl">国电西高</a>
            </div>
            
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <div key={item.name} className="relative dropdown">
                  <a
                    href={item.href}
                    className="px-4 py-4 text-gray-700 hover:text-primary transition-colors relative"
                  >
                    {item.name}
                    {item.children && <span className="ml-1">▼</span>}
                  </a>
                  {item.children && (
                    <div className="dropdown-menu absolute top-full left-0 bg-white shadow-lg border border-gray-100 py-2 z-50 min-w-48">
                      {item.children.map((child) => (
                        <a
                          key={child.name}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white transition-colors"
                        >
                          {child.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSearch} className="hidden lg:flex items-center">
              <div className="relative">
                <input
                  type="text"
                  placeholder="请输入产品名称"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-48 px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-accent"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-accent"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </form>
            
            <button
              className="lg:hidden p-2 text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            {navItems.map((item) => (
              <div key={item.name}>
                <a
                  href={item.href}
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-50"
                  onClick={() => item.children || setIsMobileMenuOpen(false)}
                >
                  {item.name}
                  {item.children && <span className="ml-1">▼</span>}
                </a>
                {item.children && (
                  <div className="bg-gray-50">
                    {item.children.map((child) => (
                      <a
                        key={child.name}
                        href={child.href}
                        className="block px-8 py-2 text-sm text-gray-600 hover:bg-gray-100"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {child.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header
