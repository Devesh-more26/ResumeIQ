import Upload from "./Upload"
import { useNavigate } from 'react-router'

const Home = () => {
    const navigate = useNavigate()

    return (
        <div className="">
            <div className="flex justify-between">
                this is home component
                <button
                    className="w-[150px] h-[40px] bg-green-400 rounded-2xl"
                >Upload</button>
            </div>

            <div>
                <Upload />
            </div>
        </div>
    )
}

export default Home