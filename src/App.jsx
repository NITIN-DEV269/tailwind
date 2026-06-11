
import './App.css'

function App() {


  return (
    <>
      <section className="container h-screen  py-6 px-5 flex justify-center m-auto items-center   " >
        <div className="space-y-2 p-4">
          <div className='flex item-center bg-green-500 py-3 px-4 rounded-lg border-l-4 border dark:border-green-600 transition duration-300 ease-in-out hover:bg-green-200 dark:hover:bg-green-500 transform hover:scale-105'>
            <svg
              stroke="currentColor"
              viewBox="0 0 24 24"
              fill="none"
              class="h-5 w-5 flex-shrink-0 mr-2 text-green-600"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13 16h-1v-4h1m0-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                stroke-width="2"
                stroke-linejoin="round"
                stroke-linecap="round"
              ></path>
            </svg>
            <p class="text-xs font-semibold">Success - Everything went smoothly!</p>
          </div>
          <div className='flex item-center bg-blue-500 py-3 px-4 rounded-lg border-l-4 border dark:border-blue-600 transition duration-300 ease-in-out hover:bg-blue-200 dark:hover:bg-blue-600 transform hover:scale-105'>
            <svg
              stroke="currentColor"
              viewBox="0 0 24 24"
              fill="none"
              class="h-5 w-5 flex-shrink-0 mr-2 text-green-600"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13 16h-1v-4h1m0-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                stroke-width="2"
                stroke-linejoin="round"
                stroke-linecap="round"
              ></path>
            </svg>
            <p class="text-xs font-semibold">Success - Everything went smoothly!</p>
          </div>
          <div className='flex item-center bg-orange-500 py-3 px-4 rounded-lg border-l-4 border dark:border-orange-600 transition duration-300 ease-in-out hover:bg-orange-200 dark:hover:bg-orange-500 transform hover:scale-105'>
            <svg
              stroke="currentColor"
              viewBox="0 0 24 24"
              fill="none"
              class="h-5 w-5 flex-shrink-0 mr-2 text-green-600"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13 16h-1v-4h1m0-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                stroke-width="2"
                stroke-linejoin="round"
                stroke-linecap="round"
              ></path>
            </svg>
            <p class="text-xs font-semibold">Success - Everything went smoothly!</p>
          </div>
          <div className='flex item-center bg-red-500 py-3 px-4 rounded-lg border-l-4 border dark:border-red-600 transition duration-300 ease-in-out hover:bg-red-200 dark:hover:bg-red-500 transform hover:scale-105'>
            <svg
              stroke="currentColor"
              viewBox="0 0 24 24"
              fill="none"
              class="h-5 w-5 flex-shrink-0 mr-2 text-green-600"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13 16h-1v-4h1m0-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                stroke-width="2"
                stroke-linejoin="round"
                stroke-linecap="round"
              ></path>
            </svg>
            <p class="text-xs font-semibold">Success - Everything went smoothly!</p>
          </div>
        </div>
      </section>
<section>
   <nav className="bg-gray-900 text-white px-6 py-4
 flex items-center justify-between">
            {/* Logo */}
            <span className="text-xl font-bold text-blue-400">MyApp</span>

            {/* Links — hidden on mobile, visible on md+ */}
            <ul className="hidden md:flex gap-6 text-sm font-medium">
              <li><a className="hover:text-blue-400 transition-colors" href="#">Home</a></li>
              <li><a className="hover:text-blue-400 transition-colors" href="#">About</a></li>
              <li><a className="hover:text-blue-400 transition-colors" href="#">Services</a></li>
              <li><a className="hover:text-blue-400 transition-colors" href="#">Contact</a></li>
            </ul>

            {/* CTA Button */}
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2
 rounded-lg text-sm font-semibold transition-colors">
              Sign In
            </button>
          </nav>
</section>

  




    </>
  )
}

export default App
