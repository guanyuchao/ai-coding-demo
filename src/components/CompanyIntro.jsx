const CompanyIntro = () => {
  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://picsum.photos/1920/1080?random=10"
            alt="背景"
            className="w-full h-full object-cover"
            onError={(e) => { e.target.style.display = 'none' }}
          />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-primary/30"></div>
            <div className="relative bg-gray-800 rounded-lg overflow-hidden shadow-2xl">
              <div className="aspect-video flex items-center justify-center relative">
                <img
                  src="https://via.placeholder.com/640x360?text=企业宣传视频"
                  alt="企业宣传视频"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <button className="w-20 h-20 bg-primary/80 hover:bg-primary rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-3 bg-gray-900">
                <div className="flex items-center space-x-2">
                  <span className="text-white text-sm">0:00</span>
                  <div className="flex-1 h-1 bg-gray-700 rounded-full mx-2">
                    <div className="h-full bg-primary rounded-full w-0"></div>
                  </div>
                  <span className="text-gray-400 text-sm">03:45</span>
                </div>
                <div className="flex items-center space-x-3">
                  <button className="text-gray-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    </svg>
                  </button>
                  <button className="text-gray-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="text-white">
            <div className="flex items-center space-x-3 mb-4">
              <div className="h-px w-12 bg-primary"></div>
              <span className="text-sm text-gray-400 tracking-widest">COMPANY</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">INTRODUCTION</h2>
            <h3 className="text-xl font-semibold text-primary mb-6">企业简介</h3>
            
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                武汉国电中星电力设备有限公司是一家专业从事电力、电气测试设备，集研发、生产、经营于一体的高新技术企业。公司拥有雄厚的技术人才，并通过与武汉各大院校、科研院所的广泛合作，向全国电力行业提供大量的优质产品与完善的售后服务。
              </p>
              <p>
                公司以产品质量为企业的核心，以市场导向，以满足用户为主题，得到广大用户赞誉。
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-2xl font-bold">15+</div>
                  <div className="text-sm text-gray-400">年行业经验</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-2xl font-bold">200+</div>
                  <div className="text-sm text-gray-400">专业团队</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-2xl font-bold">5000+</div>
                  <div className="text-sm text-gray-400">服务客户</div>
                </div>
              </div>
            </div>

            <button className="mt-8 bg-primary hover:bg-accent text-white px-8 py-3 rounded font-medium transition-colors duration-300 shadow-lg hover:shadow-xl">
              了解更多
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CompanyIntro