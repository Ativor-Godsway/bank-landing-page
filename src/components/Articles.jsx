import currencyImage from '../assets/images/image-currency.jpg'
import restaurant from '../assets/images/image-restaurant.jpg'
import plane from '../assets/images/image-plane.jpg'
import confetti from '../assets/images/image-confetti.jpg'

export default function Ariticles() {
    return(
        <main id='articles' className='bg-[#f2f1f1e2]' >
            <h2 className='text-2xl md:text-4xl lg:text-5xl text-center py-10 ' >Latest Articles</h2>
            <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-20 p-5 md:p-20 lg:gap-5 " >
                <div className="bg-white  " >
                    <img className=' w-[100%] '
                    src={currencyImage} alt="Currency Image" />
                        <div className='p-5 ' >
                        <p className="text-[#878787] text-[0.8rem]" >By Claire Robinson</p>
                        <h3 className="text-[1.4rem] mt-3 " >Receive money in any currency with no fees</h3>
                        <p className="text-[1.1rem] text-[#555555] mt-4 " >The world is getting smaller and we are gettin more mobile. So why should you be forced to recieve money in only a single... </p>
                    </div>
                </div>
                <div className="bg-white  " >
                    <img className=' w-[100%] '
                    src={restaurant} alt="Currency Image" />
                        <div className='p-5 ' >
                        <p className="text-[#878787] text-[0.8rem]" >By Claire Robinson</p>
                        <h3 className="text-[1.4rem] mt-3 " >Treat yourself without worring about money</h3>
                        <p className="text-[1.1rem] text-[#555555] mt-4 " >The world is getting smaller and we are gettin more mobile. So why should you be forced to recieve money in only a single... </p>
                    </div>
                </div>
                <div className="bg-white  " >
                    <img className=' w-[100%] '
                    src={plane} alt="Currency Image" />
                        <div className='p-5 ' >
                        <p className="text-[#878787] text-[0.8rem]" >By Claire Robinson</p>
                        <h3 className="text-[1.4rem] mt-3 " >Take your digital card wherever you go.</h3>
                        <p className="text-[1.1rem] text-[#555555] mt-4 " >The world is getting smaller and we are gettin more mobile. So why should you be forced to recieve money in only a single... </p>
                    </div>
                </div>
                <div className="bg-white  " >
                    <img className=' w-[100%] '
                    src={confetti} alt="Currency Image" />
                        <div className='p-5 ' >
                        <p className="text-[#878787] text-[0.8rem]" >By Claire Robinson</p>
                        <h3 className="text-[1.4rem] mt-3 " >Our invite-only Beta cards are now live.</h3>
                        <p className="text-[1.1rem] text-[#555555] mt-4 " >The world is getting smaller and we are gettin more mobile. So why should you be forced to recieve money in only a single... </p>
                    </div>
                </div>
            </div>
        </main>
    )
}