import { useNavigate } from 'react-router'


const Header = () => {

    const navigate = useNavigate();

    return (
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
            <div className="max-w-7xl mx-auto flex flex-wrap gap-4 px-6 py-3.5 justify-between items-center">
                <div className="flex items-center gap-8">
                    <div
                        className="text-xl font-bold tracking-tight cursor-pointer"
                        onClick={() => navigate('/')}
                    >
                        ResumeIQ
                    </div>
                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
                        <div className="hover:text-slate-500 transition-colors duration-200 cursor-pointer">Research</div>
                        <div className="hover:text-slate-500 transition-colors duration-200 cursor-pointer">Product</div>
                        <div className="hover:text-slate-500 transition-colors duration-200 cursor-pointer">Business</div>
                        <div className="hover:text-slate-500 transition-colors duration-200 cursor-pointer">Developers</div>
                        <div className="hover:text-slate-500 transition-colors duration-200 cursor-pointer">Company</div>
                        <div className="hover:text-slate-500 transition-colors duration-200 cursor-pointer">Foundation</div>
                    </nav>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        className="text-white bg-black px-5 py-2 min-w-[6rem] text-sm font-medium rounded-full cursor-pointer hover:text-slate-300 hover:bg-neutral-800 transition-all duration-200"
                        onClick={() => navigate('/login')}
                    >Log in</button>

                    <button
                        className="text-white bg-black px-6 py-2 min-w-[8rem] text-sm font-medium rounded-full cursor-pointer hover:text-slate-300 hover:bg-neutral-800 transition-all duration-200"
                        onClick={() => navigate('/register')}
                    >Register</button>
                </div>
            </div>
        </header>
    )
}

export default Header