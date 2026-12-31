
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './component/Card'

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)
  const [loading, setLoading] = useState(false)

  const getData = async () => {
    try {
      setLoading(true)

      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=10`
      )

      setUserData(response.data)

    } catch (error) {
      console.log("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [index])

  return (
    <div className='bg-black min-h-screen p-4 text-white'>

      <h1 className='text-2xl font-bold text-center mb-5'>
        Image Gallery
      </h1>

      {/* Images Section */}

      {loading ? (

        <h3 className='text-center text-gray-400'>
          Loading...
        </h3>

      ) : (

        <div className='grid grid-cols-5 gap-4 p-2'>

          {userData.map((elem) => (
            <Card key={elem.id} elem={elem} />
          ))}

        </div>

      )}

      {/* Pagination */}

      <div className='flex justify-center items-center gap-6 p-5'>

        <button
          disabled={index === 1 || loading}
          className='bg-amber-400 text-black px-5 py-2 rounded font-semibold active:scale-95 disabled:opacity-40 cursor-pointer'
          onClick={() => setIndex(index - 1)}
        >
          Previous
        </button>

        <h4 className='font-bold'>
          Page {index}
        </h4>

        <button
          disabled={loading}
          className='bg-amber-400 text-black px-5 py-2 rounded font-semibold active:scale-95 disabled:opacity-40 cursor-pointer'
          onClick={() => setIndex(index + 1)}
        >
          Next
        </button>

      </div>

    </div>
  )
}

export default App
