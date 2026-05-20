const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-xl mb-4">国电西高</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              武汉国电西高电气有限公司是专业从事电力系统高压测试设备、继电保护及自动化系统研发、生产和销售的高新技术企业。
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">快速链接</h4>
            <ul className="text-gray-300 text-sm space-y-2">
              <li><a href="#" className="hover:text-accent transition-colors">关于我们</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">产品中心</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">新闻资讯</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">工程服务</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">服务支持</h4>
            <ul className="text-gray-300 text-sm space-y-2">
              <li><a href="#" className="hover:text-accent transition-colors">售后服务</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">技术支持</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">资料下载</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">常见问题</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">联系方式</h4>
            <div className="flex space-x-4 mb-4">
              <div className="bg-white p-2">
                <img src="https://via.placeholder.com/60" alt="微信公众号" className="w-16 h-16" />
              </div>
              <div className="bg-white p-2">
                <img src="https://via.placeholder.com/60" alt="手机站" className="w-16 h-16" />
              </div>
            </div>
            <div className="text-gray-300 text-sm">
              <p className="mb-1">联系电话：027-87878787</p>
              <p className="mb-1">传真：027-87878788</p>
              <p>地址：武汉市洪山区高新技术开发区</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-600 mt-8 pt-6">
          <div className="text-center text-gray-300 text-sm">
            <p>Copyright 2026 国电西高电气有限公司 All Rights Reserved</p>
            <p className="mt-1">鄂ICP备12345678号-1</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
