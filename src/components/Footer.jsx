import { Link } from 'react-router-dom';
import { FaFacebook, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  let today = new Date();
  let year = today.getFullYear();

  return (    
    <div className='w-full bg-slate-600 text-white flex justify-between items-center pt-3 pb-4.5 px-5 lg:px-15'>
      <div>
        <Link className='text-sm'>SOFT <span className='text-yellow-500 text-sm uppercase'>Minds</span><small className='block text-xs'>Copyright &copy; <span className="year">{year}</span></small></Link>
      </div>
      <div className='text-sm flex justify-between items-center gap-2 sm:gap-4 sm:pr-10' id='footer-menu'>
        <Link to='/' className='hover:text-yellow-500'>Home</Link>
        <Link to='/about' className='hover:text-yellow-500'>About</Link>
        <Link to='/articles' className='hover:text-yellow-500'>Articles</Link>
        <Link to='/community' className='hover:text-yellow-500'>Community</Link>
      </div>
      <div className="flex justify-center items-center gap-4">
        <Link to="#">
          <FaFacebook className="text-white" size={20} />
        </Link>
        <Link to="#">
          <FaLinkedinIn className="text-white" size={20} />
        </Link>
        <Link to="#">
          <FaWhatsapp className="text-white" size={20} />
        </Link>
      </div>
    </div>
  )
}

export default Footer;