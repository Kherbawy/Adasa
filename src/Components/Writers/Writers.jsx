
export default function Writers({ posts }) {

    return (
        <>

            <section className="bg-black py-10  ">

                <div className="mx-auto w-[90%] md:w-[80%]">


                    <div className='text-white flex justify-center items-center gap-2 w-fit mx-auto p-2 border border-amber-600 rounded-3xl ahlanbtn'>

                        <i className="fa-solid fa-circle text-[8px] text-orange-500"></i>



                        <p className='text-sm'>   فريقنا </p>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center my-3">تعرف على كتابنا</h2>
                    <p className="text-lg text-neutral-400 max-w-2xl mx-auto text-center">فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.</p>


                    <div className="writers-cards-holder my-10 flex flex-col md:flex-row  flex-wrap">

                        {posts.map((post) =>
                            <div className=" w-full md:w-1/3 my-3">
                                <div className="cursor-pointer inner bg-[#161616] flex flex-col rounded-3xl items-center gap-2 p-5 group border border-[#262626] hover:border-orange-500/30 transition-all duration-300 w-[95%] mx-auto">


                                    <div className="icon size-24 rounded-full relative border-4 border-[#262626] group-hover:border-orange-500/30 transition-all duration-300">
                                        <img className="rounded-full" src={post.author.avatar} alt="" />

                                        <span className="absolute bottom-0 size-6 rounded-full bg-orange-500 flex justify-center items-center text-white"> <i className="fa-solid fa-check text-xs"></i></span>

                                    </div>

                                    <h3 className="font-bold text-white text-lg mt-2"> {post.author.name}  </h3>

                                    <p className="text-orange-500 text-sm font-medium mb-4"> {post.author.role} </p>

                                    <div className="flex gap-3">
                                        <div className="social flex justify-center items-center size-9 rounded-sm bg-[#262626] text-neutral-500 cursor-pointer hover:bg-orange-500 transition-all duration-300 hover:text-white">
                                            <a href="https://twitter.com" target="blank"><i className="fa-brands fa-x-twitter" /></a>

                                        </div>
                                        <div className="social flex justify-center items-center size-9 rounded-sm bg-[#262626] text-neutral-500 cursor-pointer hover:bg-slate-600 transition-all duration-300 hover:text-white">
                                            <a href="https://github.com" target="blank"><i className="fa-brands fa-github" /></a>

                                        </div>
                                        <div className="social flex justify-center items-center size-9 rounded-sm bg-[#262626] text-neutral-500 cursor-pointer hover:bg-blue-500 transition-all duration-300 hover:text-white">
                                            <a href="https://linkedin.com" target="blank"><i className="fa-brands fa-linkedin" /></a>

                                        </div>

                                    </div>

                                </div>

                            </div>)}


                    </div>

                </div>
            </section>


        </>
    )
}
