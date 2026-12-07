import BlogPosts from "../BlogPosts/BlogPosts";


export default function Blog() {
  return (
    <>
      <section>

        <div className="relative overflow-hidden py-20">

          <div className="absolute inset-0 bg-[#0a0a0a]" />

          <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />

          <div className="absolute inset-0">
            <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

            <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-yellow-500/5 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">

            <span className="section-label mb-6 inline-flex items-center gap-2 text-orange-500 ahlanbtn px-4 py-2 rounded-4xl border border-orange">

              <i className="fa-solid fa-circle text-[8px]"></i>
              <i className="fa-regular fa-newspaper"></i>

              مدونتنا
            </span>

            <h1 className="mb-6 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              استكشف <span className="text-orange-500">مقالاتنا</span>
            </h1>

            <p className="mx-auto max-w-2xl text-xl text-neutral-400">
              اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
            </p>

          </div>
        </div>



      <BlogPosts/>


      </section>
    </>
  )
}
