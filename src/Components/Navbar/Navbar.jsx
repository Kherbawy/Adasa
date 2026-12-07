import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
    return (
        <>

            <nav className="bg-[#161616] fixed w-full z-20 top-0 inset-s-0 border-b">
                <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
                    <Link to="" className="flex items-center space-x-3 rtl:space-x-reverse">
                        <img src="https://adasa-psi.vercel.app/assets/logo-GdqARQRt.png" className="size-12 " alt="Flowbite Logo" />

                        <div className="flex flex-col">
                            <p className="text-xl font-semibold whitespace-nowrap text-white">عدسة</p>
                            <p className="text-[12px] main-color text-heading font-semibold whitespace-nowrap hidden md:block">عالم التصوير الفوتوغرافي</p>
                        </div>
                    </Link>

                    <button data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-default" aria-expanded="false">
                        <span className="sr-only">Open main menu</span>
                        <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth={2} d="M5 7h14M5 12h14M5 17h14" /></svg>
                    </button>

                    <div className="hidden w-full md:block md:w-auto" id="navbar-default">
                        <ul className="bg-black font-medium flex flex-col gap-3 p-1 mt-4 border rounded-3xl border-gray-600 md:flex-row rtl:space-x-reverse md:mt-0">
                            <li>
                                <NavLink to="" className="block py-2 px-4 rounded main-text" aria-current="page">الرئيسية</NavLink>
                            </li>

                            <li>
                                <NavLink to="blog" className="block py-2 px-4 rounded md:hover:bg-transparent md:border-0 md:dark:hover:bg-transparent main-text">المدونة</NavLink>
                            </li>

                            <li>
                                <NavLink to="about" className="block py-2 px-4 rounded md:hover:bg-transparent md:border-0 md:dark:hover:bg-transparent main-text">من نحن</NavLink>
                            </li>
                        </ul>

                        <button className='bg-amber-600 py-3 px-5 rounded-3xl text-white font-bold w-full my-3 md:hidden'><Link to="blog"> ابدأ القراءة</Link></button>
                    </div>

                    <div className='hidden md:flex gap-3'>
                        <div className='size-11 items-center justify-center cursor-pointer rounded-2xl border-2 border-transparent hover:border-amber-600 transition-all duration-300 group hidden md:flex'>
                            <span><i className="fa-solid fa-magnifying-glass main-text group-hover:text-amber-600 transition-all duration-300"></i></span>
                        </div>

                        <Link className='bg-amber-600 py-3 px-5 rounded-3xl text-white font-bold hidden md:flex' to="blog"> ابدأ القراءة</Link>
                    </div>
                </div>
            </nav>


        </>
    )
}
