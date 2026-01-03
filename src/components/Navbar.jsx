import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center bg-(--c2) py-5 px-14'><Link to='/' className='text-2xl font-medium'>Media Search</Link>
        <div className='flex gap-5 text-xl items-center'>
        <Link className='text-base font-medium active:scale-90 bg-(--c4) text-(--c1) rounded px-4 py-2' to='/'>Search</Link>
        <Link className='text-base text-medium active:scale-90 bg-(--c4) text-(--c1) rounded px-4 py-2' to='/collection'>Collection</Link>
        </div>
        </div>
  )
}

export default Navbar