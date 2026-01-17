import { LucideOctagonAlert } from 'lucide-react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <header>
        <nav className='px-10 py-4 flex justify-between items-center bg-gray-200'>
            <Link href='/' className='logo flex gap-2'>
                <LucideOctagonAlert/>
                <p>Developer Event</p>
            </Link>
            <ul className='flex gap-10 itms-center'>
                <Link href="/">Home</Link>
                <Link href="/">Events</Link>
                <Link href="/">Create Event</Link>
            </ul>
        </nav>
    </header>
  )
}

export default Navbar
