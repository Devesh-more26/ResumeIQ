import { useState } from 'react'
import { useNavigate } from 'react-router'


const Register = () => {
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            console.log({
                username,
                email,
                password,
            });
            const response = await fetch('http://127.0.0.1:8000/register/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: username,
                    email: email,
                    password: password,
                }),
            })

            const data = await response.json();
            console.log(response.status);
            console.log(data);

            if (response.ok) {
                navigate('/login');
            }

        } catch (err) {
            console.log(err);
        }
    }

    const onChange = () => {

    }


    return (
        <div className="lg:grid lg:grid-cols-2 lg:gap-0">
            <div className="flex items-center justify-center">
                {/* <div className="animate-blob top-0 left-0 right-0 bottom-0 w-[20rem] h-[20rem] absolute rounded-full blur-3xl bg-blue-100 "></div> */}
                <div className="glass rounded-xl md:w-[50%] lg:w-[85%]">
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col p-5 justify-evenly">

                        <h1 
                            onClick={() => navigate('/')}
                            className='text-4xl mb-4 font-bold mb-4'
                        >ResumeIQ</h1>

                        <h1 className="font-bold text-2xl mb-1">Create your account</h1>
                        <div className="flex ml-1">
                            <h6>Already have one?</h6>
                            <h6 
                                onClick={() => navigate('/login')}
                                className="ml-2 text-blue-700 hover:text-blue-400 cursor-pointer"
                            >Sign in</h6>
                        </div>
                        <label className="mb-3 ml-2">Username</label>
                        <input
                            className="text-slate-600 bg-slate-100 mb-5 w-full p-3 rounded-lg border-none focus:outline-none focus:ring-0"
                            type="text"
                            placeholder="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <label className="mb-3 ml-2">Email</label>
                        <input
                            className="text-slate-600 bg-slate-100 mb-5 w-full p-3 rounded-lg border-none focus:outline-none focus:ring-0"
                            type="text"
                            placeholder="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <label className="mb-3 ml-2">Password</label>
                        <input
                            className=" text-slate-600 bg-slate-100 mb-5 w-full p-3 rounded-lg border-none focus:outline-none focus:ring-0"
                            type="text"
                            placeholder="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button
                            className="w-full bg-gradient-to-br from-blue-200 via-blue-250 to-blue-300 p-3 rounded-lg text-white cursor-pointer"
                        >Create account</button>
                    </form>
                </div>
            </div>
            <div className="lg:bg-gradient-to-b from-blue-200 via-blue-250 to-blue-300 lg:h-[631px]  ">

            </div>
        </div>
    )
}

export default Register