import { useState } from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Loader2Icon } from 'lucide-react'
import CloudShape from '../components/CloudShape'

const Layout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const { loading } = useSelector((state) => state.workspace)

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen dashboard-sky-canvas">
                <Loader2Icon className="size-8 text-blue-600 animate-spin" />
            </div>
        )
    }

    return (
        <div className="relative flex h-screen w-screen dashboard-sky-canvas text-slate-900 antialiased overflow-hidden p-2 sm:p-3 lg:p-3.5 gap-3 sm:gap-3.5 select-text">
            {/* Ambient background sky clouds */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
                <div className="absolute -top-16 -left-20 w-[500px] cloud-float-1 opacity-75">
                    <CloudShape variant={1} className="w-full h-auto" />
                </div>
                <div className="absolute top-10 -right-24 w-[540px] cloud-float-2 opacity-75">
                    <CloudShape variant={2} className="w-full h-auto" />
                </div>
                <div className="absolute bottom-10 -left-16 w-[450px] cloud-float-3 opacity-60">
                    <CloudShape variant={3} className="w-full h-auto" />
                </div>
                <div className="absolute top-1/2 -right-20 w-[480px] cloud-float-1 opacity-50">
                    <CloudShape variant={1} className="w-full h-auto" />
                </div>
            </div>

            {/* Floating Sidebar Card */}
            <div className="relative z-10 flex h-full">
                <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
            </div>

            {/* Main Application Container */}
            <div className="relative z-10 flex-1 flex flex-col h-full min-w-0 overflow-hidden">
                {/* Top Navigation Header */}
                <Navbar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

                {/* Main Scrollable Canvas */}
                <main className="flex-1 overflow-y-auto px-2 sm:px-6 py-2 pb-10">
                    <div className="max-w-[1400px] mx-auto w-full">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    )
}

export default Layout
