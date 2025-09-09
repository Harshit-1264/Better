import Link from 'next/link'
import React from 'react'

const  Navbar = () => {
  return (
    <header className="site-header">
        <div className="container nav-inner">
            <div className="brand">
                <Link href="/" className='logo'>
                    Better<span className='dot'>.</span>
                </Link>
            </div>
            <nav className='nav-links'>
                <Link href='/' className='nav-link'>Home</Link>
                <Link href='/about-us' className='nav-link'>About</Link>
                <Link href='/mortgage-calculator' className='nav-link'>Mortgage Calculator</Link>
                <Link href='/start' className='nav-link'>Start</Link>
            </nav>
        </div> 
    </header>
  )
}

export default Navbar