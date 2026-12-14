import { useState } from 'react'

import FAQ from "./FAQ.js"
import Header from './Header'

const Landing = () => {
    const [openFaq, setOpenFaq] = useState(null);

    const handleDropdown = (id) => {
        // If the clicked FAQ is already open, close it (set to null); otherwise, open it
        setOpenFaq(openFaq === id ? null : id);
    };

    const faqItems = [
        { id: 1, question: FAQ.question.q1, answer: FAQ.answer.a1 },
        { id: 2, question: FAQ.question.q2, answer: FAQ.answer.a2 },
        { id: 3, question: FAQ.question.q3, answer: FAQ.answer.a3 },
        { id: 4, question: FAQ.question.q4, answer: FAQ.answer.a4 },
    ];

    return (
        <div className='min-h-screen bg-white text-black'>
            {/* Header - navbar */}
            <Header />

            {/* hero section */}
            <div className='relative w-full overflow-hidden mt-2 bg-black rounded-t-3xl'>
                <div className='pointer-events-none top-[-50px] left-[-100px] blob blur-3xl animate-blob rounded-full opacity-45 w-[400px] h-[400px] bg-linear-to-r from-blue-400 to-purple-400 absolute z-10'></div>
                <div className='pointer-events-none bottom-[-50px] right-[-100px] blob blur-3xl animate-blob rounded-full opacity-45 w-[400px] h-[400px] bg-linear-to-r from-blue-400 to-purple-400 absolute z-10'></div>

                <div className='pointer-events-none absolute inset-0 blur-2xs opacity-20 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:40px_40px]'></div>

                <div className='relative z-20 max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 min-h-[380px] flex flex-col justify-center gap-2'>
                    <h1 className='text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight'>Test Your Resume.</h1>
                    <h2 className='text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight'>And Let AI Review Your</h2>
                    <h2 className='text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight'>Resume and Give Score.</h2>
                </div>
            </div>

            {/* quick statistics */}
            <div className='max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 mt-6 gap-4 md:gap-8 px-6 md:px-10'>
                <div className='min-h-[84px] px-6 py-4 text-white text-center shadow-lg rounded-full bg-linear-to-b from-blue-400 via-blue-500 via-blue-600 via-blue-700 to-blue-800 flex items-center justify-center font-bold text-lg tracking-tight transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl'>AI Powered</div>
                <div className='min-h-[84px] px-6 py-4 text-white text-center shadow-lg rounded-full bg-linear-to-b from-blue-400 via-blue-500 via-blue-600 via-blue-700 to-blue-800  flex items-center justify-center font-bold text-lg tracking-tight transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl'>100 score scale</div>
                <div className='min-h-[84px] px-6 py-4 text-white text-center shadow-lg rounded-full bg-linear-to-b from-blue-400 via-blue-500 via-blue-600 via-blue-700 to-blue-800  flex items-center justify-center font-bold text-lg tracking-tight transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl'>24/7 Available</div>
            </div>

            {/* how it works section */}
            <div className='bg-black mt-8 w-full text-white'>
                <div className='max-w-7xl mx-auto px-6 md:px-10 py-10 md:py-12'>
                    <h1 className='text-3xl font-bold tracking-tight mb-6'>How it Works</h1>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6'>
                        <h3 className='text-lg md:text-xl font-medium border border-slate-800 bg-slate-950/60 rounded-xl px-5 py-4 hover:border-slate-700 transition-colors duration-200'>1. Upload your resume</h3>
                        <h3 className='text-lg md:text-xl font-medium border border-slate-800 bg-slate-950/60 rounded-xl px-5 py-4 hover:border-slate-700 transition-colors duration-200'>2. AI analyzes your content</h3>
                        <h3 className='text-lg md:text-xl font-medium border border-slate-800 bg-slate-950/60 rounded-xl px-5 py-4 hover:border-slate-700 transition-colors duration-200'>3. Get your resume score</h3>
                    </div>
                </div>
            </div>

            {/* what we analyze section */}
            <div className='max-w-7xl mx-auto px-6 md:px-10 py-10'>
                <h1 className='text-3xl font-bold tracking-tight mb-6'>What we Analyze</h1>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                    <h1 className='text-center flex items-center justify-center text-xl font-semibold bg-linear-to-b from-blue-400 via-blue-500 via-blue-600 via-blue-700 to-blue-800 text-white rounded-full p-6 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200'>Resume Structure</h1>
                    <h1 className='text-center flex items-center justify-center text-xl font-semibold bg-linear-to-b from-blue-400 via-blue-500 via-blue-600 via-blue-700 to-blue-800 text-white rounded-full p-6 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200'>Skills & Keywords</h1>
                    <h1 className='text-center flex items-center justify-center text-xl font-semibold bg-linear-to-b from-blue-400 via-blue-500 via-blue-600 via-blue-700 to-blue-800 text-white rounded-full p-6 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200'>Experience</h1>
                    <h1 className='text-center flex items-center justify-center text-xl font-semibold bg-linear-to-b from-blue-400 via-blue-500 via-blue-600 via-blue-700 to-blue-800 text-white rounded-full p-6 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200'>Content Quality</h1>
                </div>
            </div>

            {/* sample analysis section */}
            <div className='max-w-7xl mx-auto px-6 md:px-10'>
                <div className='w-full bg-black rounded-2xl px-6 md:px-10 py-8 shadow-xl'>
                    <span className='inline-block bg-green-400 text-black text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4'>Sample Analysis</span>
                    <div className='flex flex-wrap items-baseline justify-between gap-2 mb-3'>
                        <h1 className='text-white text-sm md:text-base font-semibold tracking-wider'>OVERALL RESUME SCORE</h1>
                        <span className='text-green-500 text-3xl md:text-4xl font-bold'>82/100</span>
                    </div>
                    <div className='w-full h-5 rounded-full bg-slate-800 border-slate-600 border overflow-hidden'>
                        <div className='bg-green-400 w-[82%] h-full rounded-full'></div>
                    </div>
                </div>
            </div>

            {/* FAQs section */}
            <div className='max-w-7xl mx-auto flex justify-center py-12 px-6 md:px-10'>
                <div className='w-full md:w-[80%]'>
                    <h1 className='text-3xl font-bold tracking-tight mb-6'>Frequently Asked Questions</h1>

                    <div className='space-y-3'>
                        {faqItems.map((item) => (
                            <div key={item.id} className='space-y-1.5'>
                                <div
                                    onClick={() => handleDropdown(item.id)}
                                    className='px-5 py-3.5 flex items-center justify-between gap-4 bg-slate-300 border-slate-200 shadow-md hover:shadow-lg border-double border-4 rounded-xl cursor-pointer transition-all duration-200'
                                >
                                    <h1 className='font-medium text-base md:text-lg'>{item.question}</h1>
                                    <div className={`flex items-center justify-center transition-transform duration-200 ${openFaq === item.id ? 'rotate-180' : 'rotate-0'}`}>
                                        <span className="material-symbols-outlined">stat_minus_1</span>
                                    </div>
                                </div>

                                {openFaq === item.id && (
                                    <div className='bg-slate-200 px-6 py-3.5 border-slate-100 border-double border-4 rounded-xl text-slate-800'>
                                        {item.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* footer section */}
            <footer className='w-full bg-black text-white mt-6'>
                <div className='max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-8'>
                    <h1 className='text-white text-4xl md:text-6xl font-black tracking-tight'>ResumeIQ</h1>

                    <ul className='text-white space-y-3 text-base'>
                        <li>
                            <span className='border-b border-transparent hover:border-white cursor-pointer transition-colors duration-200'>About</span>
                        </li>
                        <li>
                            <span className='border-b border-transparent hover:border-white cursor-pointer transition-colors duration-200'>Privacy Policy</span>
                        </li>
                        <li>
                            <span className='border-b border-transparent hover:border-white cursor-pointer transition-colors duration-200'>Contact</span>
                        </li>
                        <li>
                            <a
                                href="https://github.com/Devesh-more26/ResumeIQ"
                                className='border-b border-transparent hover:border-white transition-colors duration-200'
                            >Github</a>
                        </li>
                    </ul>
                </div>
            </footer>

        </div>
    )
}


export default Landing