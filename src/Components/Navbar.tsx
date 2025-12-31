import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div>
      <Link href="/">Home</Link>
      <Link href="/menu">menu</Link>
      <Link href="/contact">contact</Link>
    </div>
  )
}

export default Navbar
