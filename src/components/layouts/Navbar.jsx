import React from 'react'

function Navbar() {
  return (
    <nav class="bg-white shadow-md px-6 py-3 flex justify-between items-center">
  <div class="text-xl font-bold">Logo</div>
  <ul class="hidden md:flex space-x-6 text-gray-700 font-medium">
    <li><a href="#" class="hover:text-blue-600">Home</a></li>
    <li><a href="#" class="hover:text-blue-600">About</a></li>
    <li><a href="#" class="hover:text-blue-600">Services</a></li>
    <li><a href="#" class="hover:text-blue-600">Contact</a></li>
  </ul>
  <button class="md:hidden text-gray-600">
    ☰
  </button>
</nav>

  )
}

export default Navbar