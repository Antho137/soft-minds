import { useState } from "react";
import { NavLink as Link } from 'react-router-dom';
import { FaUsers, FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className='w-full bg-blue-800 fixed top-0 z-10'>
      <div className='text-white flex justify-between items-center gap-5 pt-3 pb-4.5 px-5 md:px-10'>
        <div className='flex justify-between items-center gap-1'>
          <FaUsers className="text-white" size={30} />
          <Link className='text-md text-center uppercase'>
            Soft <span className="text-yellow-500">Minds</span>
          </Link>
        </div>
        <div className="sm:hidden">
          <button className="text-white pt-1" onClick={handleMenu}>
            {!isMenuOpen ? (
              <FaBars className="fas fa-bars text-white text-2xl" />
            ) : (
              <FaTimes className="fas fa-times text-white text-2xl" />
            )}
          </button>
        </div>
        <ul className="hidden text-sm sm:flex space-x-4">
          <li>
            <Link 
              to='/'
              className={({ isActive }) =>
                isActive
                  ? "text-yellow-500 px-3"
                  : "text-white"
              }
            > 
              Home
            </Link>
          </li>
          <li>
            <Link 
              to='/about'
              className={({ isActive }) =>
                isActive
                  ? "text-yellow-500 px-3"
                  : "text-white"
              }
            >
              About
            </Link>
          </li>
          <li>
            <Link 
              to='/articles'
              className={({ isActive }) =>
                isActive
                  ? "text-yellow-500 px-3"
                  : "text-white"
              }
            >
              Articles
            </Link>
          </li>
          <li>
            <Link 
              to='/community'
              className={({ isActive }) =>
                isActive
                  ? "text-yellow-500 px-3"
                  : "text-white"
              }
            >
              Community
            </Link>            
          </li>
        </ul>
      </div>
      {isMenuOpen ? (
        <ul className="bg-blue-800 text-sm flex justify-around items-center md:hidden mb-5 py-2">
          <li className="py-2">
            <Link
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-yellow-500 px-3"
                  : "text-white"
              }
            >
              Home
            </Link>
          </li>
          <li className="py-2">
            <Link
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-yellow-500 px-3"
                  : "text-white"
              }
            >
              About
            </Link>
          </li>
          <li>
            <Link 
              to='/articles'
              className={({ isActive }) =>
                isActive
                  ? "text-yellow-500 px-3"
                  : "text-white"
              }
            >
              Articles
            </Link>
          </li>
          <li className="py-2">
            <Link
              to="/community"
              className={({ isActive }) =>
                isActive
                  ? "text-yellow-500 px-3"
                  : "text-white"
              }
            >
              Community
            </Link>
          </li>
        </ul>
      ) : null}
    </div>
  )
}

export default Header;