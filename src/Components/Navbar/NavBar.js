import React from 'react'
import './NavBar.css'

function Navbar() {
    return (
        <div className='navbar'>
            <img className='logo' src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/1920px-Netflix_2015_logo.svg.png" alt="Netflix Logo" />

            <ul className='nav-links'>
                <li className='nav-items'>Trending</li>
                <li className='nav-items'>TV Shows</li>
                <li className='nav-items'>Movies</li>
                <li className='nav-items'>Drama</li>
                <li className='nav-items'>My Library</li>
            </ul>
            <img className='avatar' src="https://i.pinimg.com/originals/0d/dc/ca/0ddccae723d85a703b798a5e682c23c1.png" alt="Avatar" />
        </div>
    )
}

export default Navbar
