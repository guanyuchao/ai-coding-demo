const ProductGrid = () => {
  const products = [
    {
      id: 1,
      name: 'ZX-A带电电缆识别仪',
      description: '用于识别带电电缆的专业设备，操作简便，识别准确。',
      image: 'https://via.placeholder.com/300x200?text=ZX-A带电电缆识别仪',
    },
    {
      id: 2,
      name: 'GD-9000高压试验装置',
      description: '高精度高压试验设备，满足各类电力测试需求。',
      image: 'https://via.placeholder.com/300x200?text=GD-9000高压试验装置',
    },
    {
      id: 3,
      name: 'JB-1000继电保护测试仪',
      description: '专业继电保护测试设备，功能强大，性能稳定。',
      image: 'https://via.placeholder.com/300x200?text=JB-1000继电保护测试仪',
    },
    {
      id: 4,
      name: 'CT伏安特性测试仪',
      description: '用于测试CT伏安特性的专用仪器，精度高，可靠性强。',
      image: 'https://via.placeholder.com/300x200?text=CT伏安特性测试仪',
    },
    {
      id: 5,
      name: 'SF6气体检漏仪',
      description: '高精度SF6气体泄漏检测设备，灵敏度高，响应快速。',
      image: 'https://via.placeholder.com/300x200?text=SF6气体检漏仪',
    },
    {
      id: 6,
      name: '变压器损耗测试仪',
      description: '专业变压器损耗测试设备，测量准确，操作便捷。',
      image: 'https://via.placeholder.com/300x200?text=变压器损耗测试仪',
    },
    {
      id: 7,
      name: '氧化锌避雷器测试仪',
      description: '用于测试氧化锌避雷器特性的专业仪器。',
      image: 'https://via.placeholder.com/300x200?text=氧化锌避雷器测试仪',
    },
    {
      id: 8,
      name: '绝缘电阻测试仪',
      description: '高精度绝缘电阻测量设备，适用于各种绝缘测试场景。',
      image: 'https://via.placeholder.com/300x200?text=绝缘电阻测试仪',
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-primary mb-12">产品中心</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-primary mb-2">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-4">{product.description}</p>
                <button className="w-full bg-accent hover:bg-blue-600 text-white py-2 rounded transition-colors">
                  查看详情
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductGrid
