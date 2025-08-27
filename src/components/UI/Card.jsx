import React from 'react'

function Card() {
  return (
   <>
   <div class="max-w-sm bg-white shadow-lg rounded-2xl overflow-hidden">
  <img src="https://picsum.photos/400/200" alt="Image" class="w-full" />
  <div class="p-4">
    <h2 class="text-lg font-semibold mb-2">Card Title</h2>
    <p class="text-gray-600 mb-3">Details about Card</p>
    <button class="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700">Read More</button>
  </div>
</div>

   </>
  )
}

export default Card