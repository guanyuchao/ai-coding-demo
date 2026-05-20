import { useState, useEffect } from 'react'
import ServiceCommitment from '../components/ServiceCommitment'
import ProductCategories from '../components/ProductCategories'
import CompanyIntro from '../components/CompanyIntro'
import NewsAndAwards from '../components/NewsAndAwards'

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const products = [
    { id: 1, name: 'ZX-A带电电缆识别仪', description: '用于识别带电电缆的专业设备', color: 'bg-red-500' },
    { id: 2, name: 'GD-9000高压试验装置', description: '高精度高压试验设备', color: 'bg-blue-500' },
    { id: 3, name: 'JB-1000继电保护测试仪', description: '专业继电保护测试设备', color: 'bg-green-500' },
    { id: 4, name: 'CT伏安特性测试仪', description: '用于测试CT伏安特性', color: 'bg-yellow-500' },
    { id: 5, name: 'SF6气体检漏仪', description: '高精度SF6气体泄漏检测', color: 'bg-purple-500' },
    { id: 6, name: '变压器损耗测试仪', description: '专业变压器损耗测试', color: 'bg-pink-500' },
    { id: 7, name: '氧化锌避雷器测试仪', description: '用于测试氧化锌避雷器特性', color: 'bg-indigo-500' },
    { id: 8, name: '绝缘电阻测试仪', description: '高精度绝缘电阻测量', color: 'bg-teal-500' },
  ]

  const totalSlides = Math.ceil(products.length / 3)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides)
    }, 5000)
    return () => clearInterval(timer)
  }, [totalSlides])

  const getCurrentProducts = () => {
    const start = currentSlide * 3
    return products.slice(start, start + 3)
  }

  const handleProductClick = (productId) => {
    window.open(`/product/${productId}`, '_blank')
  }

  return (
    <div>
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-3">产品展示</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {getCurrentProducts().map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleProductClick(product.id)}
                  className="block cursor-pointer"
                >
                  <div className="relative group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
                    <div className={`${product.color} aspect-square flex items-center justify-center`}>
                      <span className="text-white text-lg font-bold">{product.name}</span>
                    </div>
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex flex-col items-center justify-center p-4">
                      <h3 className="text-white text-lg font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                        {product.name}
                      </h3>
                      <p className="text-white text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 opacity-0 group-hover:opacity-100">
                        {product.description}
                      </p>
                      <button className="mt-3 bg-white text-primary px-4 py-1 rounded text-sm font-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-150 opacity-0 group-hover:opacity-100">
                        查看详情
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center items-center space-x-4 mt-8">
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <div className="flex space-x-2">
                {Array.from({ length: totalSlides }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentSlide ? 'bg-primary' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % totalSlides)}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      <ProductCategories />

      <CompanyIntro />

      <NewsAndAwards />

      <ServiceCommitment />
    </div>
  )
}

export default Home
