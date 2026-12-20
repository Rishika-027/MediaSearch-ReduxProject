import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div className='px-10 py-6 flex justify-between items-center font-serif sticky top-0 left-0 right-0 z-50 shadow rounded-b-3xl text-(--text-color)' id='nav'>
            <Link to='/' className='text-3xl font-semibold '>MediaSearch</Link>
            <div className='flex gap-5 items-center text-2xl font-light '>
                <Link to='/'>Home</Link>
                <Link to='/collection'>Collection</Link>

            </div>
        </div>
    )
}

export default Navbar
