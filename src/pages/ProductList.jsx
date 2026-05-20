import { useParams, Link } from 'react-router-dom'

const ProductList = () => {
  const { categoryId } = useParams()

  const categories = {
    1: { name: '串联谐振装置', description: '高精度串联谐振测试设备' },
    2: { name: '高压试验设备', description: '专业高压试验装置' },
    3: { name: '变压器测试系列', description: '变压器综合测试设备' },
    4: { name: '二次保护测试系列', description: '继电保护测试设备' },
    5: { name: '开关测试系列', description: '开关特性测试设备' },
    6: { name: '避雷器测试系列', description: '避雷器特性测试设备' },
    7: { name: '电缆测试系列', description: '电缆故障测试设备' },
    8: { name: '电力计量系列', description: '电能质量分析设备' },
    9: { name: '标准电源系列', description: '高精度标准电源' },
    10: { name: '接地/绝缘系列', description: '接地绝缘测试设备' },
    11: { name: 'SF6油化测试系列', description: 'SF6气体分析设备' },
    12: { name: '蓄电池系列', description: '蓄电池测试设备' },
  }

  const categoryProducts = {
    1: [
      { id: 101, name: 'ZX-A串联谐振装置', description: '高精度串联谐振测试设备', color: 'bg-red-500' },
      { id: 102, name: 'ZX-B变频串联谐振', description: '变频控制串联谐振系统', color: 'bg-orange-500' },
      { id: 103, name: 'ZX-C电缆谐振装置', description: '电缆专用谐振测试设备', color: 'bg-yellow-500' },
      { id: 104, name: 'ZX-D工频谐振装置', description: '工频串联谐振测试', color: 'bg-green-500' },
      { id: 105, name: 'ZX-E调频谐振装置', description: '调频串联谐振设备', color: 'bg-teal-500' },
      { id: 106, name: 'ZX-F便携式谐振仪', description: '便携式谐振测试仪', color: 'bg-blue-500' },
    ],
    2: [
      { id: 201, name: 'GD-9000高压试验装置', description: '高精度高压试验设备', color: 'bg-blue-500' },
      { id: 202, name: 'GD-8000耐压测试仪', description: '专业耐压测试设备', color: 'bg-indigo-500' },
      { id: 203, name: 'GD-7000直流高压发生器', description: '直流高压发生装置', color: 'bg-purple-500' },
      { id: 204, name: 'GD-6000冲击电压发生器', description: '冲击电压测试设备', color: 'bg-pink-500' },
      { id: 205, name: 'GD-5000试验变压器', description: '高压试验变压器', color: 'bg-red-500' },
    ],
    3: [
      { id: 301, name: 'BY-A变压器测试仪', description: '变压器综合测试设备', color: 'bg-green-500' },
      { id: 302, name: 'BY-B变比测试仪', description: '变压器变比测试设备', color: 'bg-teal-500' },
      { id: 303, name: 'BY-C绕组变形测试仪', description: '绕组变形分析设备', color: 'bg-blue-500' },
      { id: 304, name: 'BY-D直流电阻测试仪', description: '变压器直流电阻测试', color: 'bg-indigo-500' },
      { id: 305, name: 'BY-E容量特性测试仪', description: '变压器容量特性测试', color: 'bg-purple-500' },
    ],
    4: [
      { id: 401, name: 'JB-1000继电保护测试仪', description: '专业继电保护测试设备', color: 'bg-purple-500' },
      { id: 402, name: 'JB-2000微机保护测试仪', description: '微机保护测试系统', color: 'bg-pink-500' },
      { id: 403, name: 'JB-3000继保校验仪', description: '继电保护校验设备', color: 'bg-red-500' },
      { id: 404, name: 'JB-4000光数字继保测试仪', description: '数字化继电保护测试', color: 'bg-orange-500' },
    ],
    5: [
      { id: 501, name: 'KG-A开关特性测试仪', description: '开关特性分析设备', color: 'bg-yellow-500' },
      { id: 502, name: 'KG-B断路器测试仪', description: '断路器测试设备', color: 'bg-orange-500' },
      { id: 503, name: 'KG-C开关柜测试仪', description: '开关柜综合测试设备', color: 'bg-red-500' },
      { id: 504, name: 'KG-D回路电阻测试仪', description: '回路电阻测量设备', color: 'bg-pink-500' },
    ],
    6: [
      { id: 601, name: 'BL-A避雷器测试仪', description: '避雷器特性测试设备', color: 'bg-blue-500' },
      { id: 602, name: 'BL-B氧化锌避雷器测试仪', description: '氧化锌避雷器测试', color: 'bg-indigo-500' },
      { id: 603, name: 'BL-C避雷器在线监测', description: '避雷器在线监测设备', color: 'bg-purple-500' },
      { id: 604, name: 'BL-D放电计数器测试仪', description: '避雷器放电计数器测试', color: 'bg-pink-500' },
    ],
    7: [
      { id: 701, name: 'DL-A电缆故障测试仪', description: '电缆故障定位设备', color: 'bg-green-500' },
      { id: 702, name: 'DL-B带电电缆识别仪', description: '带电电缆识别设备', color: 'bg-teal-500' },
      { id: 703, name: 'DL-C电缆路径仪', description: '电缆路径探测设备', color: 'bg-blue-500' },
      { id: 704, name: 'DL-D电缆刺扎器', description: '电缆安全刺扎设备', color: 'bg-indigo-500' },
    ],
    8: [
      { id: 801, name: 'JL-A电能质量分析仪', description: '电能质量分析设备', color: 'bg-purple-500' },
      { id: 802, name: 'JL-B谐波分析仪', description: '谐波分析测试设备', color: 'bg-pink-500' },
      { id: 803, name: 'JL-C功率分析仪', description: '功率分析测量设备', color: 'bg-red-500' },
      { id: 804, name: 'JL-D三相多功能用电检查仪', description: '多功能用电检查', color: 'bg-orange-500' },
    ],
    9: [
      { id: 901, name: 'DY-A标准电源', description: '高精度标准电源', color: 'bg-yellow-500' },
      { id: 902, name: 'DY-B程控电源', description: '可编程控制电源', color: 'bg-orange-500' },
      { id: 903, name: 'DY-C变频电源', description: '变频交流电源', color: 'bg-red-500' },
      { id: 904, name: 'DY-D直流稳压电源', description: '直流稳定电源', color: 'bg-pink-500' },
    ],
    10: [
      { id: 1001, name: 'JD-A接地电阻测试仪', description: '接地电阻测量设备', color: 'bg-teal-500' },
      { id: 1002, name: 'JD-B绝缘电阻测试仪', description: '绝缘电阻测量设备', color: 'bg-blue-500' },
      { id: 1003, name: 'JD-C接地导通测试仪', description: '接地导通测试设备', color: 'bg-indigo-500' },
      { id: 1004, name: 'JD-D兆欧表', description: '高阻值测量仪表', color: 'bg-purple-500' },
    ],
    11: [
      { id: 1101, name: 'SF6-A气体检漏仪', description: 'SF6气体泄漏检测', color: 'bg-blue-500' },
      { id: 1102, name: 'SF6-B气体分析仪', description: 'SF6气体成分分析', color: 'bg-indigo-500' },
      { id: 1103, name: 'SF6-C油化分析仪', description: '油化分析测试设备', color: 'bg-purple-500' },
      { id: 1104, name: 'SF6-D露点仪', description: '气体露点测量设备', color: 'bg-pink-500' },
    ],
    12: [
      { id: 1201, name: 'DC-A蓄电池测试仪', description: '蓄电池容量测试', color: 'bg-green-500' },
      { id: 1202, name: 'DC-B蓄电池巡检仪', description: '蓄电池在线巡检', color: 'bg-teal-500' },
      { id: 1203, name: 'DC-C蓄电池充电机', description: '蓄电池充电设备', color: 'bg-blue-500' },
      { id: 1204, name: 'DC-D蓄电池内阻测试仪', description: '蓄电池内阻测量', color: 'bg-indigo-500' },
    ],
  }

  const currentCategory = categories[categoryId] || { name: '全部产品', description: '产品列表' }
  const products = categoryId ? (categoryProducts[categoryId] || []) : Object.values(categoryProducts).flat()

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-2xl font-bold text-primary">{currentCategory.name}</h1>
          <p className="text-gray-500 mt-1">{currentCategory.description}</p>
          <div className="w-24 h-1 bg-primary mt-3"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => window.open(`/product/${product.id}`, '_blank')}
              className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`${product.color} aspect-square flex items-center justify-center`}>
                <span className="text-white text-sm font-bold text-center px-4">{product.name}</span>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-gray-800 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-3">{product.description}</p>
                <button className="w-full bg-primary text-white py-2 rounded hover:bg-accent transition-colors">
                  查看详情
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link to="/" className="inline-flex items-center text-primary hover:text-accent">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            返回首页
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProductList