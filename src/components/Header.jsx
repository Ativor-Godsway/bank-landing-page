import darkLogo from '../assets/images/logo-dark.svg'
import hamburgerIcon from '../assets/images/icon-hamburger.svg'
import { useState } from 'react'

export default function Header() {
    const [showMenu, setShowMenu] = useState(false)

    return(
        <header className='flex justify-between items-center bg-[#f1f0f0] h-20 px-5 fixed w-[100vw] z-10 ' >
            <img src={darkLogo} alt="Logo" className='z-10' />
            <nav className= ' hidden md:block ' >
                    <ul className='flex gap-10 p-10  ' >
                        <li className=' h-20 transition-all duration-300 hover:border-b-4 border-green-500 flex justify-center items-center text-[#8d8c8c] hover:text-black '
                        ><a href="#home">Home</a></li>
                        <li className=' h-20 transition-all duration-300 hover:border-b-4 border-green-500 flex justify-center items-center text-[#8d8c8c] hover:text-black'
                        ><a href="#about">About</a></li>
                        <li className=' h-20 transition-all duration-300 hover:border-b-4 border-green-500 flex justify-center items-center text-[#8d8c8c] hover:text-black'
                        ><a href="#articles">Articles</a></li>
                        <li className=' h-20 transition-all duration-300 hover:border-b-4 border-green-500 flex justify-center items-center text-[#8d8c8c] hover:text-black'
                        ><a href="#footer">Contact</a></li>
                    </ul>
                </nav>
            <button className='hidden md:block bg-[linear-gradient(48deg,_hsl(192,69%,51%)_5%,_hsl(136,64%,51%)_95%)]  px-8 py-2 rounded-full text-white hover:text-[#c6c6c6] ' >
                Request Invite
            </button>
            {
                showMenu &&
                <nav className= 'bg-[#fffffff3] absolute top-24 rounded-xl  m-auto w-[90vw] shadow-[0_40px_80px_rgba(0,0,0,0.4)] md:hidden ' >
                    <ul className='flex flex-col items-center text-2xl gap-3 p-10 ' >
                        <li className='transition-all duration-300 border-b-4 border-transparent hover:border-black' ><a href="#home">Home</a></li>
                        <li className='transition-all duration-300 border-b-4 border-transparent hover:border-black' ><a href="#about">About</a></li>
                        <li className='transition-all duration-300 border-b-4 border-transparent hover:border-black' ><a href="#articles">Articles</a></li>
                        <li className='transition-all duration-300 border-b-4 border-transparent hover:border-black' ><a href="#footer">Contact</a></li>
                    </ul>
                </nav>
            }
            <img className='w-8 block md:hidden ' 
            src={hamburgerIcon} alt="More" onClick={() => setShowMenu(!showMenu) } />
        </header>
    )
}