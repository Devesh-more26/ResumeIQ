import Upload from "./Upload"
import { useNavigate } from 'react-router'

const Home = () => {
    const navigate = useNavigate()

    return (
        <div>
            <div className="flex justify-between">
                <h1 className="text-2xl font-bold pl-5 cursor-pointer"
                    onClick={() => navigate("/")}
                >ResumeIQ</h1>
                {/* <button
                    className="w-[150px] h-[40px] bg-green-400 rounded-2xl"
                >Upload</button> */}
            </div>

            <div className="min-h-screen w-[100%] overflow-auto bg-black h-full">
                <Upload />
            </div>
        </div>
    )
}

export default Home