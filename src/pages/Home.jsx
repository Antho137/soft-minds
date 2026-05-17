import { Link } from 'react-router-dom';
import Faq from '../components/Faq';

const Home = () => {

  return (
    <div className="bg-slate-300 relative min-h-dvh mx-auto py-10 md:py-15 px-10 lg:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 justify-center items-center gap-15 my-10 mx-auto sm:px-10 py-5">
        <div className="text-center mx-auto intro">
          <h2 className="text-indigo-900 text-3xl lg:text-4xl md:w-80 lg:w-90 mb-3 mx-auto font-normal">
            Connecting people for concrete solutions
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl">
            We share the value of integrity with a common interest of looking for solution to society problems.
            <span className="block my-3">
              <Link
                className="bg-blue-700 text-white text-[14px] pt-1 pb-1.5 px-5 font-normal hover:bg-white hover:text-blue-700 hover:border border-blue-700 hover:font-bold rounded-xl"
                href="/register"
              >
                Become member
              </Link>
            </span>
          </p>
        </div>
        <div className="mx-auto">
          <img src="./active-people.png" alt="Active people"        className="rounded-xl" />
        </div>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-5 my-10 sm:px-10 py-5'>
        <div className="bg-slate-200 text-center p-5 rounded-xl articles">
          <h3 className="text-indigo-900 text-xl lg:text-2xl mb-2">
            Society structures
          </h3>
          <p className="text-md">
            Our society need the solide functional structures that provide solutions for critical problems the world is faced to nowadays.
          </p>
          <button className="bg-blue-700 text-white text-sm lg:text-md pt-0.5 pb-1.5 px-4 my-3 rounded-xl cursor-pointer hover:bg-white hover:font-bold hover:text-blue-700 border border-blue-700">
            Read more
          </button>
        </div>
        <div className="bg-slate-200 text-center p-5 rounded-xl articles">
          <h3 className="text-indigo-900 text-xl lg:text-2xl mb-2">
            What is matter
          </h3>
          <p className="text-md">
            What is matter or not to say what is important for all of us must be the focus. The life has a value if it is build around a purpose.
          </p>
          <button className="bg-blue-700 text-white text-sm lg:text-md pt-0.5 pb-1.5 px-4 my-3 rounded-xl cursor-pointer hover:bg-white hover:font-bold hover:text-blue-700 border border-blue-700">
            Read more
          </button>
        </div>
        <div className="bg-slate-200 text-center p-5 rounded-xl articles">
          <h3 className="text-indigo-900 text-xl lg:text-2xl mb-2">
            What is about
          </h3>
          <p className="text-md"> 
            The community success means a true collaboration between its members. It is about solutions which give the life its value. 
          </p>
          <button className="bg-blue-700 text-white text-sm lg:text-md pt-0.5 pb-1.5 px-4 my-3 rounded-xl cursor-pointer hover:bg-white hover:font-bold hover:text-blue-700 border border-blue-700">
            Read more
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 justify-center items-center gap-20 my-10 mx-auto sm:px-10 py-5">
        <div className="mx-auto">
          <img src="./community.png" alt="Community" className="rounded-xl" />
        </div>
        <div className="text-center mx-auto">
          <h3 className="text-indigo-900 text-2xl sm:text-3xl md:w-80 mb-3 mx-auto font-normal">
            Life equality chances
          </h3>
          <p className="text-md">
            The opportunity for people's better live still remains a dream. Yes, life equality chances is possible, as long as there is a global  strategy to implement it. Even, it is a long process, but it's worth to try than never. Life equality chances for all will be an evidence when a common interest will prevalece between nations.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 justify-center items-center gap-20 my-10 mx-auto sm:px-10 py-5">
        <Faq />
				<div className="mx-auto">
          <h3 className="text-indigo-900 text-xl lg:text-2xl font-normal mb-3 text-center">
            Sign up for the newsletter
          </h3>
          <p className="text-center">Be well informed about what is matter in today's society getting monthly articles.</p>
          <form method="post" autoComplete="off" className='bg-slate-600 my-5 p-5 border border-slate-300 rounded-md'>
            <div>
              <input 
                type="text"  
                className='w-full bg-white text-center text-sm px-3 pt-1 pb-2 rounded-md'
                placeholder="Enter your email address"
                required 
              />
            </div>
            <div className="mt-3">
              <button
                className="w-full bg-blue-600 text-white text-[14px] pt-1 pb-1.5 px-5 font-semibold rounded-md hover:bg-yellow-500 hover:font-semibold hover:text-white cursor-pointer" type="button">Sign me up</button>
            </div>
          </form>    
				</div>
      </div>
    </div>
  )
}

export default Home;