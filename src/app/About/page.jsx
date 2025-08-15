"use client"

import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/navbar';
import TeamCarousel from '@/components/About/TeamMember';
import TestimonialSlider from '@/components/About/Testimonial';
import Image from 'next/image';

export default function AboutSection() {

    const stats = [
        { title: 'Designer', percent: 75 },
        { title: 'Developer', percent: 100 },
        { title: 'Sale Agent', percent: 80 },
        { title: 'Manager', percent: 85 },
    ];

    return (
        <div className="bg-white">
            <Navbar />
            <div className="max-w-[1300px] mx-auto px-4">
                {/* Top Images */}
                <div className="mb-12 w-[1250px] mx-auto">
                    <img src="https://img.freepik.com/premium-vector/blue-background-with-word-mac-it_707237-201.jpg" className='w-full h-full rounded-xl' alt="" />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center mb-8">
                    <div className="bg-[#6d62ff] text-white h-[160px] flex flex-col gap-2 justify-center items-center rounded-2xl">
                        <h2 className="text-6xl font-semibold">800+</h2>
                        <p className="mt-1">Product Type</p>
                    </div>
                    <div className="bg-[#6d62ff] text-white h-[160px] flex flex-col gap-2 justify-center items-center rounded-2xl">
                        <h2 className="text-6xl font-bold">12+</h2>
                        <p className=" mt-1">Years of Experience</p>
                    </div>
                    <div className="bg-[#6d62ff] text-white h-[160px] flex flex-col gap-2 justify-center items-center rounded-2xl">
                        <h2 className="text-5xl font-bold">2500+</h2>
                        <p className=" mt-1">Trust Customer</p>
                    </div>
                    <div className="bg-[#6d62ff] text-white h-[160px] flex flex-col gap-2 justify-center items-center rounded-2xl">
                        <h2 className="text-6xl font-bold">15+</h2>
                        <p className=" mt-1">Store Nationwide</p>
                    </div>
                </div>

                {/* Text Content */}
                <div className="text-center flex flex-col gap-10 leading-[30px] text-[15px] text-gray-800 max-w-[1300px] mx-auto">
                    <p className="">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.
                    </p>
                    <p>
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur
                    </p>
                </div>

                {/* Signature */}
                <div className="text-center mt-8">
                    <Image
                        src="/images/signature.png"
                        alt="Signature"
                        width={100}
                        height={60}
                        className="mx-auto"
                    />
                </div>
            </div>
            {/* Percentage Circles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center py-12 bg-[#fafafa]">
                {stats.map((item, index) => (
                    <div key={index}>
                        <h3 className="text-lg font-semibold mb-4">{item.title}</h3>
                        <div className="relative w-[140px] h-[140px] mx-auto mb-4">
                            <svg className="w-full h-full transform " viewBox="0 0 36 36">
                                <path
                                    className="text-gray-200"
                                    strokeWidth="2"
                                    stroke="currentColor"
                                    fill="none"
                                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                                />
                                <path
                                    className="text-[#6d62ff]"
                                    strokeWidth="2"
                                    strokeDasharray={`${item.percent}, 100`}
                                    strokeLinecap="round"
                                    stroke="currentColor"
                                    fill="none"
                                    d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                                    style={{ transition: 'stroke-dasharray 1s ease' }}
                                />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-[#7c6bff] text-2xl font-bold">{item.percent}%</span>
                            </div>
                        </div>
                        <p className="text-[13px] text-[#444] max-w-[220px] mx-auto">
                            Consectetur adipiscing elit sed do eiusmod tempor incididunt
                        </p>
                    </div>
                ))}
            </div>
            <TeamCarousel />
            <TestimonialSlider />
            <main className=" bg-[#f8f8fa] w-full max-w-[1300px] mt-10 mx-auto">
                <div className="bg-[#3E3C84] rounded-2xl py-8 px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    {/* Text div */}
                    <div>
                        <h2 className="text-white text-2xl md:text-[28px] font-semibold">
                            Sign Up For Newsletter
                        </h2>
                        <p className="text-white text-sm md:text-base mt-1">
                            Get recommendations, tips, updates, promotions and more.
                        </p>
                    </div>

                    {/* Input Section */}
                    <form className="flex w-full md:w-auto items-center bg-white rounded-lg overflow-hidden">
                        <input
                            type="email"
                            placeholder="Your email address..."
                            className="px-4 py-3 w-full md:w-72 text-sm outline-none"
                        />
                        <button
                            type="submit"
                            className="bg-[#7765FF] text-white text-sm font-medium px-5 py-3 hover:bg-[#6859e6] transition"
                        >
                            SUBSCRIBE
                        </button>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
}

