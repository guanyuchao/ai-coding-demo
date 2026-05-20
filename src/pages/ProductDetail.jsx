import { useParams } from 'react-router-dom'

const ProductDetail = () => {
  const { id } = useParams()

  const products = [
    {
      id: 1,
      name: 'ZX-A带电电缆识别仪',
      description: '用来判别一束电缆中欲寻找的一根特定的电缆的专业仪器',
      referenceStandard: 'DL/T 409-2005',
      features: [
        '内置大功率可充锂电池，自动阻抗匹配，全自动保护。',
        '采用一体化专用工具箱式设计。',
        '具有瞬态跟踪能力。',
      ],
      intro: 'ZX-A带电电缆识别仪是为电力电缆工程师和电缆工解决电缆识别的技术问题而设计的。用户通过仪器从多根电缆中准确识别出其中某一根目标电缆，避免误锯带电电缆而引发严重事故。电缆识别是从电缆两端的操作开始的，必须保证电缆两端的双重编号准确无误，本仪器设计采用了PSK技术。无论现场工作人员的记忆多么可靠，都不能代替专业仪器的识别。本产品同时具有带电电缆识别、停电电缆识别、交流电流测试、交流电压测试功能，由发射机、发射电流钳、接收机、接收柔性电流钳、听诊器等组成，带电电缆识别时，可以在发射端预先标定10条电缆，再到远端接收识别，大大节省工程人员往返操作时间，提高工作效率。',
      aliases: ['带电电缆识别仪', '带电电缆识别仪测试仪', '电缆识别仪'],
      performance: '1. 内置大功率可充锂电池，自动阻抗匹配，全自动保护。发射机采用一体化专用工具箱式设计，采用聚丙烯塑胶作为原料，添加新型复合填充料一次注塑成形，密度小、强度、刚度、硬度、耐磨性、耐热性、绝缘性能更优越，其箱体能承受约200kg的压力，主机超大LCD实时显示剩余电池电量，白色背光、发射信号动态指示，一目了然。',
      techSpecs: [
        { name: '发射机', params: [
          { key: '输出信号', value: '正弦波/方波' },
          { key: '输出频率', value: '128Hz、256Hz、512Hz' },
          { key: '输出功率', value: '≤50W' },
          { key: '输出电流', value: '0-10A' },
          { key: '工作电源', value: '内置锂电池 DC12V' },
          { key: '工作温度', value: '-10℃~50℃' },
        ]},
        { name: '接收机', params: [
          { key: '接收频率', value: '128Hz、256Hz、512Hz' },
          { key: '增益范围', value: '0-60dB' },
          { key: '显示方式', value: 'LCD数字显示' },
          { key: '工作电源', value: '内置锂电池 DC9V' },
          { key: '工作温度', value: '-10℃~50℃' },
        ]},
        { name: '电流钳', params: [
          { key: '适用电缆', value: '直径≤120mm' },
          { key: '开合方式', value: '开口式' },
          { key: '工作温度', value: '-10℃~50℃' },
        ]},
      ],
      color: 'bg-red-500',
    },
    {
      id: 2,
      name: 'GD-9000高压试验装置',
      description: '高精度高压试验设备，满足各类电力测试需求',
      referenceStandard: 'DL/T 848.1-2010',
      features: [
        '采用一体化设计，结构紧凑，操作方便',
        '高精度测量，数字显示，读数直观',
        '多重保护功能，安全可靠',
      ],
      intro: 'GD-9000高压试验装置是我公司自主研发的新一代高压测试设备，采用先进的数字控制技术，具有精度高、稳定性好、操作简便等特点。广泛应用于电力系统、变电站、发电厂等场所的电气设备耐压试验。',
      aliases: ['高压试验装置', '耐压测试仪', '高压测试设备'],
      performance: '1. 采用进口元器件，保证设备长期稳定运行。2. 全数字化控制，自动化程度高。3. 完善的保护功能，确保操作人员安全。4. 体积小，重量轻，便于现场携带。',
      techSpecs: [
        { name: '技术参数', params: [
          { key: '输入电压', value: 'AC220V±10%' },
          { key: '输出电压', value: '0-500kV' },
          { key: '输出电流', value: '0-100mA' },
          { key: '精度等级', value: '0.5级' },
          { key: '工作频率', value: '50Hz' },
          { key: '工作温度', value: '-10℃~40℃' },
        ]},
      ],
      color: 'bg-blue-500',
    },
    {
      id: 3,
      name: 'JB-1000继电保护测试仪',
      description: '专业继电保护测试设备，功能强大，性能稳定',
      referenceStandard: 'DL/T 624-2010',
      features: [
        '支持多种保护继电器测试',
        '高精度测量，智能分析',
        '友好的人机界面，操作便捷',
      ],
      intro: 'JB-1000继电保护测试仪是一款高性能的继电保护测试设备，采用先进的数字信号处理技术，可对各种类型的继电器进行全面测试，广泛应用于电力系统的继电保护调试和维护工作。',
      aliases: ['继电保护测试仪', '继保测试仪', '保护继电器测试仪'],
      performance: '1. 采用32位高性能CPU，运算速度快。2. 高精度D/A转换，输出波形准确。3. 支持多种保护逻辑测试。4. 强大的数据分析和报表功能。',
      techSpecs: [
        { name: '交流电流', params: [
          { key: '输出范围', value: '0-30A/相' },
          { key: '精度', value: '±0.2%' },
          { key: '谐波输出', value: '0-20次' },
        ]},
        { name: '交流电压', params: [
          { key: '输出范围', value: '0-150V/相' },
          { key: '精度', value: '±0.2%' },
          { key: '谐波输出', value: '0-20次' },
        ]},
        { name: '直流电流', params: [
          { key: '输出范围', value: '0-10A' },
          { key: '精度', value: '±0.2%' },
        ]},
        { name: '直流电压', params: [
          { key: '输出范围', value: '0-300V' },
          { key: '精度', value: '±0.2%' },
        ]},
      ],
      color: 'bg-green-500',
    },
    {
      id: 4,
      name: 'CT伏安特性测试仪',
      description: '用于测试CT伏安特性的专业设备',
      referenceStandard: 'GB/T 1094.1-2013',
      features: [
        '自动测试，一键完成',
        '大屏幕显示，曲线直观',
        '数据存储，方便分析',
      ],
      intro: 'CT伏安特性测试仪是专门用于测试电流互感器伏安特性的专业设备，采用先进的电子技术，能够自动完成CT的伏安特性、变比、极性等测试项目，广泛应用于电力系统的互感器检测工作。',
      aliases: ['CT测试仪', '互感器测试仪', '伏安特性测试仪'],
      performance: '1. 全自动测试，无需人工干预。2. 大屏幕显示测试曲线，直观清晰。3. 支持数据存储和导出。4. 体积小，重量轻，便于现场使用。',
      techSpecs: [
        { name: '主要参数', params: [
          { key: '输入电压', value: 'AC220V' },
          { key: '输出电压', value: '0-1000V' },
          { key: '输出电流', value: '0-600A' },
          { key: '变比测试', value: '1-10000' },
          { key: '精度等级', value: '0.5级' },
        ]},
      ],
      color: 'bg-yellow-500',
    },
    {
      id: 5,
      name: 'SF6气体检漏仪',
      description: '高精度SF6气体泄漏检测设备',
      referenceStandard: 'DL/T 651-1998',
      features: [
        '高灵敏度检测',
        '便携式设计，方便携带',
        '声光报警，操作简单',
      ],
      intro: 'SF6气体检漏仪是用于检测SF6气体泄漏的专业仪器，采用先进的传感器技术，能够快速准确地检测出SF6气体的泄漏位置和浓度，广泛应用于电力系统的SF6设备检测和维护。',
      aliases: ['SF6检漏仪', '气体检漏仪', 'SF6检测仪'],
      performance: '1. 采用进口传感器，检测灵敏度高。2. 响应速度快，定位准确。3. 低功耗设计，续航时间长。4. 人性化操作界面，使用方便。',
      techSpecs: [
        { name: '技术指标', params: [
          { key: '检测范围', value: '0-1000ppm' },
          { key: '灵敏度', value: '≤1ppm' },
          { key: '响应时间', value: '<3秒' },
          { key: '工作电源', value: '内置锂电池' },
          { key: '工作温度', value: '-20℃~50℃' },
        ]},
      ],
      color: 'bg-purple-500',
    },
    {
      id: 6,
      name: '变压器损耗测试仪',
      description: '专业变压器损耗测试设备',
      referenceStandard: 'GB/T 1094.5-2008',
      features: [
        '精确测量损耗参数',
        '自动计算效率',
        '支持多种接线方式',
      ],
      intro: '变压器损耗测试仪是用于测量变压器空载损耗和负载损耗的专业设备，采用高精度测量技术，能够准确测量变压器的各项损耗参数，为变压器的能效评估提供可靠数据。',
      aliases: ['变压器测试仪', '损耗测试仪', '变压器参数测试仪'],
      performance: '1. 高精度测量，满足国家标准要求。2. 自动化程度高，操作简便。3. 支持多种测试方法。4. 完善的数据处理和分析功能。',
      techSpecs: [
        { name: '电压测量', params: [
          { key: '测量范围', value: '0-600V' },
          { key: '精度', value: '±0.1%' },
        ]},
        { name: '电流测量', params: [
          { key: '测量范围', value: '0-10A' },
          { key: '精度', value: '±0.1%' },
        ]},
        { name: '功率测量', params: [
          { key: '测量范围', value: '0-10kW' },
          { key: '精度', value: '±0.2%' },
        ]},
      ],
      color: 'bg-pink-500',
    },
    {
      id: 7,
      name: '氧化锌避雷器测试仪',
      description: '用于测试氧化锌避雷器特性的专业设备',
      referenceStandard: 'DL/T 846-2004',
      features: [
        '全面测试避雷器特性',
        '自动分析测试结果',
        '支持在线测试',
      ],
      intro: '氧化锌避雷器测试仪是用于测试氧化锌避雷器各项特性参数的专业设备，能够准确测量避雷器的泄漏电流、参考电压等参数，为避雷器的状态评估提供可靠依据。',
      aliases: ['避雷器测试仪', '氧化锌测试仪', 'MOA测试仪'],
      performance: '1. 采用微处理器控制，自动化程度高。2. 高精度测量，数据准确可靠。3. 支持多种测试模式。4. 友好的人机界面，操作方便。',
      techSpecs: [
        { name: '主要参数', params: [
          { key: '泄漏电流', value: '0-10mA' },
          { key: '参考电压', value: '0-10kV' },
          { key: '测量精度', value: '±1%' },
          { key: '工作电源', value: 'AC220V' },
        ]},
      ],
      color: 'bg-indigo-500',
    },
    {
      id: 8,
      name: '绝缘电阻测试仪',
      description: '高精度绝缘电阻测量设备',
      referenceStandard: 'DL/T 845.1-2004',
      features: [
        '宽量程测量',
        '自动放电保护',
        '数据存储功能',
      ],
      intro: '绝缘电阻测试仪是用于测量电气设备绝缘电阻的专业仪器，采用高压直流技术，能够准确测量各种电气设备的绝缘性能，广泛应用于电力系统的绝缘检测工作。',
      aliases: ['兆欧表', '绝缘测试仪', '摇表'],
      performance: '1. 输出电压稳定，测量准确。2. 具有自动放电功能，使用安全。3. 支持数据存储和查询。4. 便携式设计，便于现场使用。',
      techSpecs: [
        { name: '技术指标', params: [
          { key: '输出电压', value: '250V/500V/1000V/2500V/5000V' },
          { key: '测量范围', value: '0-1000GΩ' },
          { key: '精度', value: '±5%' },
          { key: '短路电流', value: '≥1mA' },
        ]},
      ],
      color: 'bg-teal-500',
    },
  ]

  const product = products.find(p => p.id === parseInt(id)) || products[0]
  const relatedProducts = products.filter(p => p.id !== parseInt(id)).slice(0, 4)

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-8 border-b border-gray-200">
          <div className="relative">
            <div className={`${product.color} aspect-square rounded-lg flex items-center justify-center border border-gray-200`}>
              <span className="text-white text-xl font-bold text-center px-4">{product.name}</span>
            </div>
            <div className="flex gap-2 mt-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`w-20 h-20 rounded border-2 ${i === 1 ? 'border-primary' : 'border-transparent'} cursor-pointer ${product.color}`}
                ></div>
              ))}
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-2">{product.description}</p>
            <p className="text-gray-500 text-sm">参考标准: {product.referenceStandard}</p>

            <div className="mt-6 space-y-2">
              {product.features.map((feature, index) => (
                <p key={index} className="text-gray-600 text-sm">
                  <span className="text-primary">●</span> {feature}
                </p>
              ))}
            </div>

            <div className="flex gap-3 mt-8">
              <button className="bg-primary hover:bg-accent text-white px-6 py-2.5 rounded font-medium transition-colors flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                说明书
              </button>
              <button className="bg-primary hover:bg-accent text-white px-6 py-2.5 rounded font-medium transition-colors flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                操作视频
              </button>
              <button className="bg-primary hover:bg-accent text-white px-6 py-2.5 rounded font-medium transition-colors flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                产品证书
              </button>
              <button className="bg-primary hover:bg-accent text-white px-6 py-2.5 rounded font-medium transition-colors flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                选型指南
              </button>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              注: 关于产品购买、技术维护等服务, 欢迎致电! <span className="text-red-500">4000-828-027</span>
            </p>
          </div>
        </div>

        <div className="py-8">
          <div className="bg-gray-100 px-4 py-3">
            <h2 className="text-lg font-bold text-gray-800">产品简介</h2>
          </div>
          <div className="p-6">
            <p className="text-gray-600 leading-relaxed mb-6">{product.intro}</p>
            
            <div className="mb-6">
              <h3 className="text-red-600 font-medium mb-2">产品别称</h3>
              <p className="text-gray-600">{product.aliases.join('、')}</p>
            </div>
          </div>
        </div>

        <div className="py-8 border-t border-gray-200">
          <div className="bg-gray-100 px-4 py-3">
            <h2 className="text-lg font-bold text-gray-800">性能特点</h2>
          </div>
          <div className="p-6">
            <p className="text-gray-600 leading-relaxed">{product.performance}</p>
          </div>
        </div>

        <div className="py-8 border-t border-gray-200">
          <div className="bg-gray-100 px-4 py-3">
            <h2 className="text-lg font-bold text-gray-800">技术指标</h2>
          </div>
          <div className="p-6">
            {product.techSpecs.map((specGroup, groupIndex) => (
              <div key={groupIndex} className="mb-6">
                <h3 className="text-primary font-medium mb-3">{specGroup.name}</h3>
                <table className="w-full border-collapse">
                  <tbody>
                    {specGroup.params.map((param, paramIndex) => (
                      <tr key={paramIndex} className={paramIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="border border-gray-200 px-4 py-3 text-gray-600 w-1/3">{param.key}</td>
                        <td className="border border-gray-200 px-4 py-3 text-gray-800">{param.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>

        <div className="py-8 border-t border-gray-200">
          <div className="bg-gray-100 px-4 py-3">
            <h2 className="text-lg font-bold text-gray-800">相关产品</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => window.open(`/product/${p.id}`, '_blank')}
                  className="cursor-pointer"
                >
                  <div className={`${p.color} aspect-square rounded-lg flex items-center justify-center mb-3`}>
                    <span className="text-white text-sm font-bold text-center px-2">{p.name}</span>
                  </div>
                  <p className="text-gray-800 text-sm font-medium text-center">{p.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail