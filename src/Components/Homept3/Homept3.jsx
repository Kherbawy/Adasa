import React from 'react'

export default function Homept3() {
    return (
        <>

            <section className='bg-[#0a0a0a] py-10'>

                <div className='mx-auto w-[90%] md:w-[80%]'>
                    <div className='text-white flex justify-center items-center gap-2 w-fit  p-2 border border-amber-600 rounded-3xl ahlanbtn mx-auto'>

                        <i className="fa-solid fa-circle text-[8px] text-orange-500"></i>

                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                        </span>

                        <p className='text-sm text-orange-500'> التصنيفات

                        </p>
                    </div>

                    <h2 className="text-center my-3 text-4xl  md:text-6xl font-bold">استكشف حسب الموضوع</h2>
                    <p className='text-neutral-500 text-center'>اعثر على محتوى مصمم حسب اهتماماتك</p>


                    <div className='row flex-col md:flex-row  my-7'>

                        <div className=' w-full md:w-1/4'>
                            <div className=" w-[80%] mx-auto my-3 cursor-pointer inner p-5 flex justify-between items-center  bg-[#161616] rounded-2xl border border-gray-800 hover:bg-linear-150 from-orange-500 to-yellow-500 transition-all duration-300 group">
                                <div>


                                    <div className='size-12 rounded-2xl flex justify-center items-center border border-orange-500 ahlanbtn'>
                                        <i className='fa-solid fa-gear text-orange-500 text-xl'></i>
                                    </div>

                                    <p className='text-lg font-bold my-2'>إضاءة</p>
                                    <p className='text-neutral-500 text-sm'>3 مقاله</p>

                                </div>

                                <div className='size-8 rounded-full flex justify-center items-center text-white bg-gray-500 opacity-0 group-hover:opacity-100 transition-all '>
                                    <i className="fa-solid fa-chevron-left"></i>
                                </div>
                            </div>
                        </div>

                        <div className=' w-full md:w-1/4'>
                            <div className=" w-[80%] mx-auto my-3 cursor-pointer inner p-5 flex justify-between items-center  bg-[#161616] rounded-2xl border border-gray-800 hover:bg-linear-150 from-orange-500 to-yellow-500 transition-all duration-300 group">
                                <div>


                                    <div className='size-12 rounded-2xl flex justify-center items-center border border-orange-500 ahlanbtn'>
                                        <i className='fa-solid fa-user text-orange-500 text-xl'></i>
                                    </div>

                                    <p className='text-lg font-bold my-2'>بورتريه</p>
                                    <p className='text-neutral-500 text-sm'>3 مقاله</p>

                                </div>

                                <div className='size-8 rounded-full flex justify-center items-center text-white bg-gray-500 opacity-0 group-hover:opacity-100 transition-all '>
                                    <i className="fa-solid fa-chevron-left"></i>
                                </div>
                            </div>
                        </div>

                        <div className=' w-full md:w-1/4'>
                            <div className=" w-[80%] mx-auto my-3 cursor-pointer inner p-5 flex justify-between items-center  bg-[#161616] rounded-2xl border border-gray-800 hover:bg-linear-150 from-orange-500 to-yellow-500 transition-all duration-300 group">
                                <div>


                                    <div className='size-12 rounded-2xl flex justify-center items-center border border-orange-500 ahlanbtn'>
                                        <i className='fa-solid fa-mountain-sun text-orange-500 text-xl'></i>
                                    </div>

                                    <p className='text-lg font-bold my-2'>مناظر طبيعية</p>
                                    <p className='text-neutral-500 text-sm'>2 مقاله</p>

                                </div>

                                <div className='size-8 rounded-full flex justify-center items-center text-white bg-gray-500 opacity-0 group-hover:opacity-100 transition-all '>
                                    <i className="fa-solid fa-chevron-left"></i>
                                </div>
                            </div>
                        </div>

                        <div className=' w-full md:w-1/4'>
                            <div className=" w-[80%] mx-auto my-3 cursor-pointer inner p-5 flex justify-between items-center  bg-[#161616] rounded-2xl border border-gray-800 hover:bg-linear-150 from-orange-500 to-yellow-500 transition-all duration-300 group">
                                <div>


                                    <div className='size-12 rounded-2xl flex justify-center items-center border border-orange-500 ahlanbtn'>
                                        <i className='fa-solid fa-sliders text-orange-500 text-xl'></i>
                                    </div>

                                    <p className='text-lg font-bold my-2'>تقنيات</p>
                                    <p className='text-neutral-500 text-sm'>5 مقاله</p>

                                </div>

                                <div className='size-8 rounded-full flex justify-center items-center text-white bg-gray-500 opacity-0 group-hover:opacity-100 transition-all '>
                                    <i className="fa-solid fa-chevron-left"></i>
                                </div>
                            </div>
                        </div>
                        <div className=' w-full md:w-1/4'>
                            <div className=" w-[80%] mx-auto my-3 cursor-pointer inner p-5 flex justify-between items-center  bg-[#161616] rounded-2xl border border-gray-800 hover:bg-linear-150 from-orange-500 to-yellow-500 transition-all duration-300 group">
                                <div>


                                    <div className='size-12 rounded-2xl flex justify-center items-center border border-orange-500 ahlanbtn'>
                                        <i className='fa-solid fa-gear text-orange-500 text-xl'></i>
                                    </div>

                                    <p className='text-lg font-bold my-2'>معدات</p>
                                    <p className='text-neutral-500 text-sm'>3 مقاله</p>

                                </div>

                                <div className='size-8 rounded-full flex justify-center items-center text-white bg-gray-500 opacity-0 group-hover:opacity-100 transition-all '>
                                    <i className="fa-solid fa-chevron-left"></i>
                                </div>
                            </div>
                        </div>
                       
     
                    </div>

                </div>
            </section>

        </>
    )
}
