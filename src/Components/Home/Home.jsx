
import { Link } from 'react-router-dom'
import Homept2 from '../Homept2/Homept2'
import Homept3 from '../Homept3/Homept3'
import Homept4 from '../Homept4/Homept4'

export default function Home() {
  return (
    <>
    

      <section className="relative min-h-screen flex items-center bg-[#0a0a0a]">

        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none"></div>

        <div className="relative z-10 mx-auto w-[90%] md:w-[80%]">

          <div className='text-white my-5 flex justify-center items-center gap-2 w-fit mx-auto p-2 border border-amber-600 rounded-3xl ahlanbtn'>

            <i className="fa-solid fa-circle text-[8px] text-orange-500"></i>

            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>

            <p className='text-sm'>مرحباً بك في عدسة</p>
          </div>

          <h1 className='text-white text-center text-5xl md:text-7xl mx-auto font-bold'>
            اكتشف <span className='text-orange-400'>فن </span> <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="text-xl md:text-2xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed my-7 text-center">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className='flex flex-col md:flex-row gap-4 justify-center'>

            <Link
              to="/blog"
              className="bg-amber-600 my-3 w-full md:w-1/4 text-white rounded-3xl p-3 hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex items-center justify-center gap-2"
            >
              استكشف المقالات
              <i className="fa-solid fa-arrow-left group-hover:-translate-x-2.5 transition-all duration-300"></i>
            </Link>

            <Link
              to="/about"
              className="my-3 w-full md:w-1/4 text-white p-3 cursor-pointer border border-slate-700 rounded-3xl hover:text-orange-400 hover:border-orange-400 transition-all duration-300 flex justify-center items-center gap-2"
            >
              <i className="fa-regular fa-circle-exclamation"></i>
              اعرف المزيد
            </Link>

          </div>

          <div
            className="w-full py-16 px-4 bg-[#0c0b0a]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
              `,
              backgroundSize: "70px 70px"
            }}
          >

            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

              <div className="bg-[#151515] border border-[#292929] rounded-[28px] flex flex-col items-center justify-center py-6 gap-1">
                <i className="fa-solid fa-newspaper text-[#ff7900] text-3xl"></i>
                <h2 className="text-[#ff7900] text-3xl font-bold">50+</h2>
                <p className="text-gray-500 text-base">مقالة</p>
              </div>

              <div className="bg-[#151515] border border-[#292929] rounded-[28px] flex flex-col items-center justify-center py-6 gap-1">
                <i className="fa-solid fa-users text-[#ff7900] text-3xl"></i>
                <h2 className="text-[#ff7900] text-3xl font-bold">+10 ألف</h2>
                <p className="text-gray-500 text-base">قارئ</p>
              </div>

              <div className="bg-[#151515] border border-[#292929] rounded-[28px] flex flex-col items-center justify-center py-6 gap-1">
                <i className="fa-solid fa-folder text-[#ff7900] text-3xl"></i>
                <h2 className="text-[#ff7900] text-3xl font-bold">4</h2>
                <p className="text-gray-500 text-base">تصنيفات</p>
              </div>

              <div className="bg-[#151515] border border-[#292929] rounded-[28px] flex flex-col items-center justify-center py-6 gap-1">
                <i className="fa-solid fa-pen-nib text-[#ff7900] text-3xl"></i>
                <h2 className="text-[#ff7900] text-3xl font-bold">6</h2>
                <p className="text-gray-500 text-base">كاتب</p>
              </div>

            </div>
          </div>

        </div>

      </section>

<Homept2/>
<Homept3/>
<Homept4/>
 
    </>
  )
}
