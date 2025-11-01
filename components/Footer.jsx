import React from 'react'

function Footer() {
  return (
    

<footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white m-4 rounded-lg shadow-lg">
    <div className="w-full mx-auto max-w-screen-xl p-6 md:flex md:items-center md:justify-between">
      <span className="text-sm sm:text-center">© 2024 <span className="font-semibold text-indigo-400">Next.js Todo App</span>. All Rights Reserved.
    </span>
    <ul className="flex flex-wrap items-center mt-3 text-sm font-medium sm:mt-0">
        <li>
            <a href="/about" className="hover:text-indigo-400 transition duration-200 me-4 md:me-6">About</a>
        </li>
        <li>
            <a href="#" className="hover:text-indigo-400 transition duration-200 me-4 md:me-6">Privacy Policy</a>
        </li>
        <li>
            <a href="#" className="hover:text-indigo-400 transition duration-200 me-4 md:me-6">Licensing</a>
        </li>
        <li>
            <a href="/contact" className="hover:text-indigo-400 transition duration-200">Contact</a>
        </li>
    </ul>
    </div>
</footer>

  )
}

export default Footer