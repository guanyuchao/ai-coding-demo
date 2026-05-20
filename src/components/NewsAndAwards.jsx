import { useState } from 'react'

const NewsAndAwards = () => {
  const [activeTab, setActiveTab] = useState('company')
  const [currentAward, setCurrentAward] = useState(0)

  const companyNews = [
    { id: 1, title: '国电中星 | 长沙瓦斯继电器校验校验装置培训圆满...', date: '2026-05-11', summary: '国电中星在长沙开展瓦斯继电器校验装置实操培训，提升技术人员现场作业能力。' },
    { id: 2, title: '客户案例 | 国网宁夏油化设备现场...', date: '04/28', summary: '' },
    { id: 3, title: '国电中星关于2026年夏季上下...', date: '04/28', summary: '' },
    { id: 4, title: '国电中星2026年五一劳动节放...', date: '04/28', summary: '' },
    { id: 5, title: '国电中星为中核集团提供工频耐...', date: '04/13', summary: '' },
    { id: 6, title: '国电中星2026年清明节放假通知', date: '03/30', summary: '' },
    { id: 7, title: '国电中星助力内蒙古客户：光伏...', date: '03/26', summary: '' },
    { id: 8, title: '国电中星为国网安徽电力提供直...', date: '02/28', summary: '' },
    { id: 9, title: '正月初八 开工大吉|春风播战鼓...', date: '02/24', summary: '' },
  ]

  const industryNews = [
    { id: 1, title: '电力行业最新政策解读与发展趋势', date: '2026-05-10', summary: '国家能源局发布最新电力行业发展规划' },
    { id: 2, title: '智能电网建设加速推进', date: '2026-05-08', summary: '新一代智能电网技术取得重大突破' },
    { id: 3, title: '新能源发电占比持续提升', date: '2026-05-05', summary: '清洁能源发展迎来新机遇' },
    { id: 4, title: '电力设备智能化改造全面启动', date: '2026-05-01', summary: '传统电力设备升级换代' },
  ]

  const techArticles = [
    { id: 1, title: '技术解析：ZX-600合并单元测试仪的核心性能与应用...' },
    { id: 2, title: '智能站合并单元测试的集成化方案：ZX-6002数模一...' },
    { id: 3, title: 'ZXRC-Ⅲ电子式热继电器校验仪技术特性与应用分...' },
    { id: 4, title: '技术解析：ZXMN-C模拟断路器装置在继电保护整...' },
    { id: 5, title: '技术文章：ZX-CA2配网电容电流测试仪的原理与...' },
    { id: 6, title: '标题：模拟断路器装置在继电保护整组试验中的应用...' },
  ]

  const awards = [
    { id: 1, title: '创新型中小企业', issuer: '湖北省经济和信息化厅', validDate: '2026.3.10-2029.3.10' },
    { id: 2, title: '湖北省高新技术企业', issuer: '湖北省科技厅', validDate: '2025-2028' },
    { id: 3, title: 'ISO9001质量管理体系认证', issuer: '中国认证认可委员会', validDate: '2024-2027' },
    { id: 4, title: '电力行业AAA级信用企业', issuer: '中国电力企业联合会', validDate: '2025-2026' },
    { id: 5, title: '重合同守信用企业', issuer: '武汉市工商行政管理局', validDate: '2024-2025' },
  ]

  const newsList = activeTab === 'company' ? companyNews : industryNews

  const handlePrevAward = () => {
    setCurrentAward((prev) => (prev - 1 + awards.length) % awards.length)
  }

  const handleNextAward = () => {
    setCurrentAward((prev) => (prev + 1) % awards.length)
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-3">新闻中心</h2>
          <p className="text-gray-500">专业打造精品电测产品，诚信赢得至高市场荣誉</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setActiveTab('company')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    activeTab === 'company' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                  <span className="font-medium">公司新闻</span>
                </button>
                <button
                  onClick={() => setActiveTab('industry')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    activeTab === 'industry' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                  <span className="font-medium">行业动态</span>
                </button>
              </div>
              <button className="text-primary hover:text-accent text-sm flex items-center">
                MORE+
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="grid grid-cols-2 gap-2 w-48 flex-shrink-0">
                    <div className="aspect-square bg-gray-200 rounded"></div>
                    <div className="aspect-square bg-gray-200 rounded"></div>
                    <div className="aspect-square bg-gray-200 rounded"></div>
                    <div className="aspect-square bg-gray-200 rounded"></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {newsList[0]?.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-2">{newsList[0]?.date}</p>
                    <p className="text-gray-600 mb-3">{newsList[0]?.summary}</p>
                    <div className="flex space-x-3">
                      <button className="bg-primary text-white px-4 py-2 rounded text-sm hover:bg-accent transition-colors">
                        查看更多
                      </button>
                      <button className="border border-primary text-primary px-4 py-2 rounded text-sm hover:bg-primary hover:text-white transition-colors">
                        查看更多
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {newsList.slice(1, 5).map((news) => (
                  <div key={news.id} className="flex items-center justify-between py-2 border-b border-gray-100 hover:bg-gray-50 px-2 -mx-2 rounded transition-colors cursor-pointer">
                    <span className="text-gray-600 text-sm truncate flex-1">
                      {news.title}
                    </span>
                    <span className="text-gray-400 text-xs ml-4 whitespace-nowrap">
                      {news.date}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                {newsList.slice(5, 9).map((news) => (
                  <div key={news.id} className="flex items-center justify-between py-2 border-b border-gray-100 hover:bg-gray-50 px-2 -mx-2 rounded transition-colors cursor-pointer">
                    <span className="text-gray-600 text-sm truncate flex-1">
                      {news.title}
                    </span>
                    <span className="text-gray-400 text-xs ml-4 whitespace-nowrap">
                      {news.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                <span className="font-bold text-gray-800">技术文章</span>
              </div>
              <button className="text-primary hover:text-accent text-sm">MORE+</button>
            </div>

            <div className="bg-gray-100 rounded-lg p-4 mb-4">
              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center rounded-lg">
                  <div className="text-center">
                    <svg className="w-16 h-16 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <div className="bg-primary text-white px-4 py-1 rounded text-sm">国电中星专属</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {techArticles.map((article) => (
                <div key={article.id} className="flex items-start space-x-2 py-2 hover:bg-gray-50 px-2 -mx-2 rounded cursor-pointer transition-colors">
                  <svg className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8z" />
                  </svg>
                  <span className="text-gray-600 text-sm">{article.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
              <span className="font-bold text-gray-800">荣誉资质</span>
            </div>
            <button className="text-primary hover:text-accent text-sm">MORE+</button>
          </div>

          <div className="relative">
            <button
              onClick={handlePrevAward}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-white border border-gray-300 rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex justify-center">
              <div className="relative">
                <div className="flex space-x-4">
                  {awards.map((award, index) => {
                    const isActive = index === currentAward
                    const isPrev = index === (currentAward - 1 + awards.length) % awards.length
                    const isNext = index === (currentAward + 1) % awards.length
                    
                    return (
                      <div
                        key={award.id}
                        className={`transition-all duration-500 ${
                          isActive 
                            ? 'w-80 h-60 z-20 scale-100' 
                            : isPrev || isNext 
                              ? 'w-64 h-48 z-10 scale-90 opacity-70' 
                              : 'hidden'
                        }`}
                      >
                        <div className={`h-full rounded-lg shadow-xl overflow-hidden ${
                          isActive ? 'border-4 border-primary' : 'border-2 border-gray-200'
                        }`}>
                          <div className={`h-full flex flex-col justify-center items-center p-6 ${
                            isActive ? 'bg-gradient-to-br from-yellow-50 to-yellow-100' : 'bg-white'
                          }`}>
                            <div className="text-center">
                              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                </svg>
                              </div>
                              <h3 className="text-xl font-bold text-gray-800 mb-2">{award.title}</h3>
                              <p className="text-sm text-gray-600 mb-1">{award.issuer}</p>
                              <p className="text-xs text-gray-400">{award.validDate}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            <button
              onClick={handleNextAward}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-white border border-gray-300 rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="flex justify-center mt-6">
            <div className="flex space-x-2">
              {awards.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentAward(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentAward ? 'bg-primary' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsAndAwards