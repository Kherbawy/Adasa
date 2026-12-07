import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <>

      <footer className='bg-black p-5'>

        <div className="mx-auto w-[90%] md:w-[80%]">

          <div className="row flex-col md:flex-row">

            <div className='w-full md:w-1/4 '>

              <div className="inner p-3">
                <div className='flex gap-2 text-xl text-white font-bold items-center '>

                  <div className='icon flex justify-center items-center bg-amber-600 size-11 rounded-2xl '>
                    <p>ع</p>

                  </div>

                  <h3>عدسة</h3>

                </div>

                <p className='text-sm text-neutral-500 mb-6 leading-relaxed'>مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.</p>

                <div className='flex gap-3'>
                  <div className=' text-xl size-10 rounded-xl flex justify-center items-center text-slate-400 bg-[#161616] border border-slate-600 hover:bg-amber-600 hover:text-white hover:scale-110 cursor-pointer transition-all duration-300 group'><a href="https://twitter.com" target='_blank'> <i className='fa-brands fa-x-twitter group-hover:scale-110 transition-all duration-300'></i></a></div>
                  <div className=' text-xl size-10 rounded-xl flex justify-center items-center text-slate-400 bg-[#161616] border border-slate-600 hover:bg-amber-600 hover:text-white hover:scale-110 cursor-pointer transition-all duration-300 group'> <a href="https://github.com" target='_blank'> <i className='fa-brands fa-github group-hover:scale-110 transition-all duration-300'></i></a></div>
                  <div className=' text-xl size-10 rounded-xl flex justify-center items-center text-slate-400 bg-[#161616] border border-slate-600 hover:bg-amber-600 hover:text-white hover:scale-110 cursor-pointer transition-all duration-300 group'> <a href="https://linkedin.com" target='_blank'> <i className='fa-brands fa-linkedin group-hover:scale-110 transition-all duration-300'></i></a></div>
                  <div className=' text-xl size-10 rounded-xl flex justify-center items-center text-slate-400 bg-[#161616] border border-slate-600 hover:bg-amber-600 hover:text-white hover:scale-110 cursor-pointer transition-all duration-300 group'> <a href="https://youtube.com" target='_blank'> <i className='fa-brands fa-youtube group-hover:scale-110 transition-all duration-300'></i></a></div>

                </div>
              </div>

            </div>

            <div className='w-full md:w-1/4'>

              <div className="inner p-3">
                <div className='flex gap-3 text-white items-center'>
                  <div className='w-8 h-0.5 bg-linear-90 from-orange-400 to-amber-700'></div>
                  <h3 className='font-semibold'>استكشف</h3>
                </div>

                <p className='my-2 text-sm group flex'><Link to="" className='text-slate-500 group-hover:text-amber-500 hover:-translate-x-1.5 transition-all  duration-300'> <i className="fa-solid fa-chevron-left invisible group-hover:visible transition-all duration-200"></i> الرئيسية</Link></p>
                <p className='my-2 text-sm group flex'><Link to="blog" className='text-slate-500 group-hover:text-amber-500 hover:-translate-x-1.5 transition-all  duration-300'> <i className="fa-solid fa-chevron-left invisible group-hover:visible transition-all duration-200"></i> المدونة</Link></p>
                <p className='my-2 text-sm group flex'><Link to="about" className='text-slate-500 group-hover:text-amber-500 hover:-translate-x-1.5 transition-all  duration-300'> <i className="fa-solid fa-chevron-left invisible group-hover:visible transition-all duration-200"></i> من نحن</Link></p>

              </div>
            </div>


            <div className='w-full md:w-1/4'>

              <div className="inner p-3">
                <div className='flex gap-3 text-white items-center'>
                  <div className='w-8 h-0.5 bg-linear-90 from-orange-400 to-amber-700'></div>
                  <h3 className='font-semibold'>التصنيفات</h3>
                </div>

                <p className='my-2 text-sm group flex'><Link to="" className='text-slate-500 group-hover:text-amber-500 hover:-translate-x-1.5 transition-all  duration-300'> <i className="fa-solid fa-chevron-left invisible group-hover:visible transition-all duration-200"></i> إضاءة</Link></p>
                <p className='my-2 text-sm group flex'><Link to="" className='text-slate-500 group-hover:text-amber-500 hover:-translate-x-1.5 transition-all  duration-300'> <i className="fa-solid fa-chevron-left invisible group-hover:visible transition-all duration-200"></i> بورتريه</Link></p>
                <p className='my-2 text-sm group flex'><Link to="" className='text-slate-500 group-hover:text-amber-500 hover:-translate-x-1.5 transition-all  duration-300'> <i className="fa-solid fa-chevron-left invisible group-hover:visible transition-all duration-200"></i> مناظر طبيعية </Link></p>
                <p className='my-2 text-sm group flex'><Link to="" className='text-slate-500 group-hover:text-amber-500 hover:-translate-x-1.5 transition-all  duration-300'> <i className="fa-solid fa-chevron-left invisible group-hover:visible transition-all duration-200"></i>  تقنيات </Link></p>

              </div>
            </div>


            <div className='w-full md:w-1/4'>


              <div className="inner p-3">
                <div className='flex gap-3 text-white items-center'>
                  <div className='w-8 h-0.5 bg-linear-90 from-orange-400 to-amber-700'></div>
                  <h3 className='font-semibold'>ابقى على اطلاع</h3>
                </div>

                <p className='text-sm text-neutral-500 leading-relaxed my-3'> اشترك للحصول على أحدث المقالات والتحديثات.</p>

                <form>
                  <input placeholder="أدخل بريدك الإلكتروني" className="w-full px-4 py-3 bg-[#161616] border border-[#262626] rounded-xl text-sm text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all duration-300 placeholder-neutral-600" type="email"></input>
                  <button className='bg-amber-600 my-3 w-full text-white rounded-3xl p-3 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer'> اشترك</button>
                </form>

              </div>


            </div>

          </div>



          <div className='p-3 mt-4 border-t border-t-slate-700 flex w-full justify-between flex-col md:flex-row gap-2 items-center'>

            <div> <p className='text-neutral-500 text-sm'>© 2026 عدسة. صنع بكل <span><i className='fa-solid fa-heart text-amber-600'></i></span> جميع الحقوق محفوظة.</p></div>
            <div>

              <div className='flex gap-5'>


                <a href="#" className='text-neutral-500 hover:text-amber-600 transition-all duration-300 text-sm'>سياسة الخصوصية</a>
                <a href="#" className='text-neutral-500 hover:text-amber-600 transition-all duration-300 text-sm'> شروط الخدمة</a>

              </div>
            </div>
          </div>


        </div>


      </footer>


    </>
  )
}
