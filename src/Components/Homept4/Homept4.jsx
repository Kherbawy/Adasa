import { Link } from "react-router-dom";
import { posts } from "../../Data/posts.json"



export default function Homept4() {




    return (
        <>
            <section className="bg-black py-10">

                <div className="mx-auto w-[90%] md:w-[80%]">




                    <div className='text-white flex justify-center items-center gap-2 w-fit  p-2 border border-amber-600 rounded-3xl ahlanbtn '>

                        <i className="fa-solid fa-circle text-[8px] text-orange-500"></i>

                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                        </span>

                        <p className='text-sm text-orange-500'> الأحدث
                        </p>
                    </div>
                    <h2 className="font-bold text-6xl my-4">أحدث المقالات</h2>

                    <div className="flex justify-between items-center my-5">

                        <p className="text-lg">محتوى جديد طازج من المطبعة
                        </p>
                        <Link className="text-orange-500 font-semibold " to="/blog">عرض جميع المقالات  <i className="fa-solid fa-arrow-left"></i></Link>
                    </div>



                    <div className="flex flex-col md:flex-row gap-4">

                        {posts.slice(3, 6).map((post) => <Link to={`/blog/${post.slug}`} className='w-full md:w-1/3 flex flex-col  group cursor-pointer'>

                            <div className='w-full  relative rounded-t-2xl overflow-hidden'>
                                <img className='group-hover:scale-110 transition-all duration-500 h-full object-cover' src={post.image} alt={post.title} />
                                <div className='absolute top-2 inset-s-2 text-white flex justify-center items-center  text-sm bg-black rounded-2xl px-3 py-1 font-bold'>  {post.category}</div>
                            </div>





                            <div className='w-full    bg-[#161616]  rounded-b-2xl  '>

                                <div className="inner p-5 md:p-10">

                                    <div className='flex items-center gap-3'>
                                        <p className='text-neutral-500 text-sm'><i className="fa-regular fa-clock"></i> {post.readTime}  </p>

                                        <div className=' flex justify-center items-center gap-2 w-fit  px-2 '>
                                            <p className='text-sm text-neutral-500'> {post.date}
                                            </p>
                                        </div>

                                    </div>

                                    <h2 className="text-2xl md:text-2xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors duration-300 leading-tight my-2">   {post.title}  </h2>
                                    <p className="text-neutral-400 mb-6 line-clamp-3 leading-relaxed"> {post.excerpt} </p>

                                    <div className=' flex justify-between mt-20 items-center'>

                                        <div className='flex  items-center gap-2'>
                                            <div className='size-12 rounded-full '> <img className='rounded-full' src={post.author.avatar} alt={post.author.name} />

                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold text-white my-1" > {post.author.name}</p>
                                                <p className="text-xs text-neutral-500" >{post.author.role} </p>
                                            </div>

                                        </div>


                                        <div className="flex justify-center items-center size-8 rounded-full bg-orange-300 text-orange-500   group-hover:bg-orange-500 transition-all duration-300" >
                                            <i className="fa-solid fa-chevron-left group-hover:text-white transition-all duration-300"></i>
                                        </div>

                                    </div>


                                </div>





                            </div>

                        </Link>)}



                    </div>


                </div>
            </section>


            <section className="bg-black py-10">
                <div className="mx-auto w-[90%] md:w-[80%]">



                    <div className="w-full md:w-[70%] md:mx-auto rounded-3xl flex flex-col items-center gap-3 justify-center p-8 bg-[#161616] text-center">




                        <div className="icon size-16 rounded-2xl bg-orange-500 flex justify-center items-center text-white text-2xl">
                            <i className="fa-regular fa-envelope"></i>
                        </div>

                        <h2 className="text-4xl font-bold">اشترك في  <span className="text-amber-400 ">  نشرتنا الإخبارية</span></h2>

                        <p className="text-neutral-500 text-lg">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>

                        <form>

                            <div className="flex flex-col md:flex-row gap-3">
                                <input type="email" className="flex-1 px-5 py-4 rounded-xl bg-[#0a0a0a] border border-[#262626] focus:outline-none focus:border-orange-500/50 text-white placeholder-neutral-500 transition-colors w-full md:w-auto" placeholder="أدخل بريدك الإلكتروني" />
                                <button type="submit" className="px-8 py-4  bg-orange-500  text-white font-semibold rounded-xl hover:bg-orange-600  transition-all duration-300 w-full md:w-auto cursor-pointer" >اشترك الآن</button>
                            </div>
                        </form>

                        <div>
                           
                           
                        </div>
                    </div>
                </div>


            </section>

        </>
    )
}
