const ServiceCommitment = () => {
  const services = [
    {
      number: '01',
      title: '提供专业客服咨询',
      description: '7x24小时专业客服团队，随时为您解答疑问，提供技术支持和产品咨询服务。',
    },
    {
      number: '02',
      title: '定制解决方案',
      description: '根据客户需求，量身定制电力测试解决方案，满足不同场景的测试需求。',
    },
    {
      number: '03',
      title: '现场技术支持',
      description: '专业工程师上门服务，提供设备安装、调试和操作培训，确保设备正常运行。',
    },
    {
      number: '04',
      title: '定期回访维护',
      description: '定期回访客户，提供设备维护保养建议，确保设备长期稳定运行。',
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-3">服务承诺</h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="text-center p-6 border border-gray-100 rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-bold">{service.number}</span>
              </div>
              <h3 className="text-lg font-semibold text-primary mb-3">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceCommitment
