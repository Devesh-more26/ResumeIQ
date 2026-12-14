import { useState } from 'react'
import { useNavigate } from 'react-router'

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('http://127.0.0.1:8000/login/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: email,
                    password: password,
                }),
            })

            const data = await response.json();

            if (response.ok) {
                navigate('/home');
            } else {
                console.log(data.message || 'Login failed');
            }
        } catch (err) {
            console.log(err);
        }
    }

    return (
        <div className="lg:grid lg:grid-cols-2">
            <div className="lg:bg-linear-to-b from-blue-400 via-blue-500 via-blue-600 via-blue-700 to-blue-800 lg:h-[631px] ">
            </div>
            <div className="flex items-center justify-center ">
                <div className="glass rounded-xl  md:w-[50%] lg:w-[85%]">
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col p-4 justify-evenly">
                        
                        <h1 
                            onClick={() => navigate('/')}
                            className='text-4xl mb-4 font-bold'
                        >ResumeIQ</h1>

                        <h1 className="font-bold text-2xl mb-1">Login your account</h1>
                        <div className="flex ml-1">
                            <h6>Already have one?</h6>
                            <h6 
                                onClick={() => navigate('/register')}
                                className="ml-2 text-blue-700 hover:text-blue-400 cursor-pointer"
                            >Register</h6>
                        </div>
                        <label className="mb-3 ml-2">Email</label>
                        <input
                            className="text-slate-600 bg-slate-100 mb-5 w-full p-3 rounded-lg border-none focus:outline-none focus:ring-0"
                            type="email"
                            placeholder="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <label className="mb-3 ml-2">Password</label>
                        <input
                            className=" text-slate-600 bg-slate-100 mb-5 w-full p-3 rounded-lg border-none focus:outline-none focus:ring-0"
                            type="password"
                            placeholder="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button
                            className="w-full bg-linear-to-b from-blue-400 via-blue-500 to-blue-600 p-3 rounded-lg text-white cursor-pointer"
                        >Log in</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login