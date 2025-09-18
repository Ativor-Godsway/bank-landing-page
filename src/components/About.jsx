import budgetingIcon from '../assets/images/icon-budgeting.svg'
import apiIcon from '../assets/images/icon-api.svg'
import onboardingIcon from '../assets/images/icon-onboarding.svg'
import onlineIcon from '../assets/images/icon-online.svg'




export default function About() {
    return(
        <main id='about' className=" bg-[hsl(220,16%,96%)] pt-20 px-7  flex flex-col items-center text-center gap-5 md:items-start md:pl-[5vw] md:text-left " >
            <h2 className='text-3xl '
            >Why Choose Digital Bank?</h2>
            <p  className="text-[#696868] "
            >We leverage Open banking to turn your bank account into your financial hub. <br />
              Control your financies like never before. </p>
            <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-6 md:pb-10 " >
                <div className=" p-10 flex flex-col items-center gap-4 md:items-start " >
                    <img src={onlineIcon} alt="Online Banking Icon" />
                    <h3 className='text-[1.4rem] ' >Online Banking</h3>
                    <p className="text-[#696868] ">Our Modern web application help your to keep track of your financies no matter where you are in the world. </p>
                </div>
                <div className=" p-10 flex flex-col items-center gap-4 md:items-start " >
                    <img src={budgetingIcon} alt="Online Banking Icon" />
                    <h3 className='text-[1.4rem] '>Simple Budgeting</h3>
                    <p className="text-[#696868] ">Our Modern web application help your to keep track of your financies no matter where you are in the world. </p>
                </div>
                <div className=" p-10 flex flex-col items-center gap-4 md:items-start " >
                    <img src={onboardingIcon} alt="Online Banking Icon" />
                    <h3 className='text-[1.4rem] '>Fast Onboarding</h3>
                    <p className="text-[#696868] "> Our Modern web application help your to keep track of your financies no matter where you are in the world. </p>
                </div>
                <div className=" p-10 flex flex-col items-center gap-4 md:items-start " >
                    <img src={apiIcon} alt="Online Banking Icon" />
                    <h3 className='text-[1.4rem] '>Open API</h3>
                    <p className="text-[#696868] ">Our Modern web application help your to keep track of your financies no matter where you are in the world. </p>
                </div>
            </div>
        </main>
    )
}