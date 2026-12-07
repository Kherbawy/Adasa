import React from 'react'

export default function Rateus() {


    const values = [
        {
            icon: "fa-solid fa-bullseye",
            title: "الجودة أولاً",
            description: "محتوى مدروس ومكتوب بخبرة",
        },
        {
            icon: "fa-solid fa-bolt",
            title: "تركيز عملي",
            description: "أمثلة واقعية يمكنك تطبيقها اليوم",
        },
        {
            icon: "fa-solid fa-handshake",
            title: "المجتمع",
            description: "تعلم مع آلاف المصورين",
        },
        {
            icon: "fa-solid fa-arrows-rotate",
            title: "دائماً محدث",
            description: "أحدث الاتجاهات وأفضل الممارسات",
        },
    ];
    return (
        <>
            <section dir="rtl" className="bg-[#111111] px-4 py-20 text-white">
                <div className="mx-auto max-w-6xl">

                    <div className="mb-20 text-center">
                        <h2 className="mb-5 flex items-center justify-center gap-4 text-3xl font-bold">
                            <span className="h-9 w-1.5 rounded-full bg-[#ff650e]"></span>
                            قيمنا
                            <span className="h-9 w-1.5 rounded-full bg-[#ff650e]"></span>
                        </h2>

                        <p className="text-gray-400">
                            المبادئ التي توجه كل ما نقوم بإنشائه
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((item, index) => (
                            <div
                                key={index}
                                className="group rounded-2xl border border-[#292929] bg-[#171717] px-5 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#ff650e]/40 hover:bg-[#FFA5001A]"
                            >
                                <i
                                    className={`${item.icon} mb-5 text-[42px] text-[#ff650e]`}
                                ></i>

                                <h3 className="mb-3 text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#ff650e]">
                                    {item.title}
                                </h3>

                                <p className="text-sm leading-7 text-gray-400">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

        </>
    )
}
