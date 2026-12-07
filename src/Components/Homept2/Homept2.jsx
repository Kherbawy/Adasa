import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { posts } from "../../Data/posts.json"


export default function Homept2() {

    
// console.log(posts);

    



    return (
        <>
            <section className='bg-black py-15'>
                <div className='mx-auto w-[90%] md:w-[80%]'>

                    <div className='text-white flex justify-center items-center gap-2 w-fit  p-2 border border-amber-600 rounded-3xl ahlanbtn '>

                        <i className="fa-solid fa-circle text-[8px] text-orange-500"></i>

                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                        </span>

                        <p className='text-sm text-orange-500'> مميز
                        </p>
                    </div>

                    <div className=' flex flex-col md:flex-row md:justify-between md:items-center'>
                        <div>
                            <h2 className=' text-3xl md:text-5xl font-bold'>مقالات مختارة</h2>
                            <p className='text-neutral-500 my-3 text-lg'> محتوى منتقى لبدء رحلة تعلمك</p>

                        </div>

                        <Link
                            to="/blog"
                            className="text-nowrap bg-amber-600 my-3 w-1/3 md:w-1/6 text-white rounded-2xl p-3  hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex items-center justify-center gap-2"
                        >
                            عرض الكل
                            <i className="fa-solid fa-arrow-left group-hover:-translate-x-2.5 transition-all duration-300"></i>
                        </Link>
                    </div>



                    <div className='flex flex-col gap-5'>


                        {posts.map((post)=> post.featured&& <Link to={`/blog/${post.slug}`} className='w-full flex flex-col md:flex-row group cursor-pointer'>

                            <div className='w-full md:w-1/2 relative rounded-t-2xl overflow-hidden md:rounded-s-2xl'>
                                <img className='group-hover:scale-110 transition-all duration-500 h-full object-cover' src={post.image} alt={post.title} />
                                <div className='absolute top-2 inset-s-2 text-white flex justify-center items-center  text-sm bg-linear-90 from-orange-600 to-orange-300 rounded-2xl px-3 py-1 font-bold'> <i className='fa-solid fa-star text-2xs'></i> مميز</div>
                            </div>





                            <div className='w-full md:w-1/2   bg-[#161616]  md:rounded-e-2xl  '>

                                <div className="inner p-5 md:p-10">

                                    <div className='flex items-center gap-3'>

                                        <div className='text-white flex justify-center items-center gap-2 w-fit  px-2 border border-amber-600 rounded-3xl ahlanbtn font-medium text-sm'>
                                            <p className='text-sm text-orange-500'> {post.category}
                                            </p>
                                        </div>

                                        <p className='text-neutral-500 text-sm'><i className="fa-regular fa-clock"></i> {post.readTime}  </p>
                                    </div>

                                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors duration-300 leading-tight">   {post.title}  </h2>
                                    <p className="text-neutral-400 mb-6 line-clamp-3 leading-relaxed">  {post.excerpt}</p>

                                    <div className=' flex justify-between mt-20'>

                                        <div className='flex  items-center gap-2'>
                                            <div className='size-12 rounded-full  relative'> <img className='rounded-full' src={post.author.avatar} alt={post.author.name} />
                                                <i className="fa-solid fa-circle  text-orange-500 absolute bottom-0 left-0 text-sm"></i>

                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold text-white my-1" > {post.author.name}</p>
                                                <p className="text-xs text-neutral-500" >{post.date}  </p>
                                            </div>

                                        </div>


                                        <span className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">اقرأ المقال
                                            <i className='fa-solid fa-arrow-left'></i>
                                        </span>

                                    </div>


                                </div>





                            </div>

                        </Link>


)}


                       




                    </div>


                </div>
            </section>
        </>
    )
}
