import logo from '../assets/images/logo-light.svg'

export default function Footer() {
    return(
        <footer id='footer' className="bg-[hsl(233,26%,24%)] text-white flex flex-col items-center gap-3 md:flex-row md:items-center md:justify-between p-10  " >
            <div className='flex flex-col items-center gap-4 '>
                <img src={logo} alt="Logo" />
                <div>
                    Socials
                </div>
            </div>
            <div>
                <nav>
                    <ul>
                        <li className='  transition-all duration-300 border-b-4 border-transparent hover:border-green-500 flex justify-center items-center text-[#8d8c8c] hover:text-white '
                        ><a href="#home">Home</a></li>
                        <li className='  transition-all duration-300 border-b-4 border-transparent hover:border-green-500 flex justify-center items-center text-[#8d8c8c] hover:text-white'
                        ><a href="#about">About</a></li>
                        <li className=' transition-all duration-300 border-b-4 border-transparent hover:border-green-500 flex justify-center items-center text-[#8d8c8c] hover:text-white'
                        ><a href="#articles">Articles</a></li>
                        <li className=' transition-all duration-300 border-b-4 border-transparent hover:border-green-500 flex justify-center items-center text-[#8d8c8c] hover:text-white'
                        ><a href="#footer">Contact</a></li>
                    </ul>
                </nav>
            </div>
            <div className='flex flex-col items-center gap-5 ' >
                <button className='block bg-[linear-gradient(48deg,_hsl(192,69%,51%)_5%,_hsl(136,64%,51%)_95%)]  px-8 py-2 rounded-full text-white hover:text-[#c6c6c6] ' >
                Request Invite
                </button>
                <p className='text-[#afafaf] text-[0.8rem] ' >Digitalbank. All rights reserved.</p>
            </div>
        </footer>
    )
}