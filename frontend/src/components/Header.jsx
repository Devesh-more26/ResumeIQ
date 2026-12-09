import {useNavigate} from 'react-router'


const Header = () => {

    const navigate = useNavigate();

    return (
        <header>
            <div className="flex w-full gird grid-cols-3 gap-4 p-2 justify-evenly items-center">
                <div className="flex items-center w-[70%]">
                    <div className="text-xl font-bold mr-3">ResumeIQ</div>
                    <div className="flex justify-evenly w-[60%] text-sm">
                        <div className="hover:text-slate-500 cursor-pointer">Research</div>
                        <div className="hover:text-slate-500 cursor-pointer">Product</div>
                        <div className="hover:text-slate-500 cursor-pointer">Business</div>
                        <div className="hover:text-slate-500 cursor-pointer">Developers</div>
                        <div className="hover:text-slate-500 cursor-pointer">Company</div>
                        <div className="hover:text-slate-500 cursor-pointer">Foundation</div>
                    </div>
                </div>
                <div className=" ">
                    <button 
                        className=" text-white bg-slate-400 mr-3 p-2 w-[6rem] rounded-full cursor-pointer hover:bg-slate-200"
                        onClick={() => navigate('/login')}
                    >Log in</button>

                    <button 
                        className="text-white bg-slate-400 p-2 w-[9rem] rounded-full cursor-pointer hover:bg-slate-200"
                        onClick={() => navigate('/register')}    
                    >Register</button>
                </div>
            </div>
        </header>
    )
}

export default Header