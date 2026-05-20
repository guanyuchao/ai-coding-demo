import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingButtons from '../components/FloatingButtons'
import BottomFloatBar from '../components/BottomFloatBar'

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20 pb-20">
        <Outlet />
      </main>
      <Footer />
      <FloatingButtons />
      <BottomFloatBar />
    </div>
  )
}

export default MainLayout
