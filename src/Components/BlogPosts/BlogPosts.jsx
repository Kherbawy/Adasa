import { useState } from "react"
import { posts } from "../../Data/posts.json"
import { Link } from "react-router-dom"


export default function BlogPosts() {
    const [selectedCategory, setSelectedCategory] = useState("")
    const [size, setSize] = useState(posts.length)
    const [searchInput, setSearchInput] = useState("")

    console.log(searchInput);

    let filteredPosts = posts

    if (selectedCategory !== "") {
        filteredPosts = posts.filter((post) => post.category == selectedCategory)
    }

    const searchedPosts = filteredPosts.filter((post) => post.category.includes(searchInput) || post.title.includes(searchInput) || post.slug.includes(searchInput))

    if (searchedPosts.length > 0) {
        filteredPosts = searchedPosts
    }




    return (
        <>

            <section className="bg-black py-10 ">

                <div className="mx-auto w-[90%] md:w-[80%] ">

                    <div className="flex flex-col md:flex-row items-center justify-between space-y-3 my-6">



                        <input onChange={(e) => setSearchInput(e.target.value)} placeholder="ابحث في المقالات..." className="bg-black   w-full md:w-1/3 p-3 rounded-xl border border-neutral-600 focus:ring-orange-500 text-white placeholder:text-neutral-500 " type="search" />


                        <div className="flex flex-wrap justify-center gap-2 ">

                            <button onClick={() => setSelectedCategory("")} className={`rounded-xl bg-[#161616]  px-4 py-2 text-sm font-medium text-neutral-400 transition-all duration-300 cursor-pointer ${selectedCategory == "" && "bg-orange-500 text-white"}`}>
                                جميع المقالات
                            </button>

                            <button onClick={() => setSelectedCategory("إضاءة")} className="rounded-xl border border-[#262626] bg-[#161616] px-4 py-2 text-sm font-medium text-neutral-400 transition-all duration-300 hover:border-orange-500/30 cursor-pointer focus:bg-orange-500 focus:text-white">
                                إضاءة
                            </button>

                            <button onClick={() => setSelectedCategory("بورتريه")} className="rounded-xl border border-[#262626] bg-[#161616] px-4 py-2 text-sm font-medium text-neutral-400 transition-all duration-300 hover:border-orange-500/30 cursor-pointer focus:bg-orange-500 focus:text-white">
                                بورتريه
                            </button>

                            <button onClick={() => setSelectedCategory("مناظر طبيعية")} className="rounded-xl border border-[#262626] bg-[#161616] px-4 py-2 text-sm font-medium text-neutral-400 transition-all duration-300 hover:border-orange-500/30 cursor-pointer focus:bg-orange-500 focus:text-white">
                                مناظر طبيعية
                            </button>

                            <button onClick={() => setSelectedCategory("تقنيات")} className="rounded-xl border border-[#262626] bg-[#161616] px-4 py-2 text-sm font-medium text-neutral-400 transition-all duration-300 hover:border-orange-500/30 cursor-pointer focus:bg-orange-500 focus:text-white">
                                تقنيات
                            </button>

                            <button onClick={() => setSelectedCategory("معدات")} className="rounded-xl border border-[#262626] bg-[#161616] px-4 py-2 text-sm font-medium text-neutral-400 transition-all duration-300 hover:border-orange-500/30 cursor-pointer focus:bg-orange-500 focus:text-white">
                                معدات
                            </button>

                        </div>







                    </div>


                    <p>
                        عرض {filteredPosts.filter((post) => selectedCategory == "" || post.category == selectedCategory).length} مقالات
                    </p>




                    <div className="flex flex-col md:flex-row flex-wrap space-y-3">
                        

                        {filteredPosts.map((post) => selectedCategory === "" || selectedCategory === post.category ? <Link to={`/blog/${post.slug}`} className='w-full md:w-1/3 flex flex-col  group cursor-pointer '>
                            <div className="inner p-0 md:p-5">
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
                            </div>

                        </Link> : "")}

                    </div>





                </div>

            </section>
        </>
    )
}
