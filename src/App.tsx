import { useEffect, useState } from "react"
import './App.css'


const API_URL = import.meta.env.VITE_POKE_API

const limit = 20

interface Pokemon {
  name: string
  url: string
  image: string
  type: string

}

function App() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([])
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setPokemon([])
  
        const response = await fetch(`${API_URL}pokemon?limit=${limit}&offset=${page * limit}`)
        const data = await response.json()

        const results = []

        for (const p of data.results) {
          const fetchDetails = await fetch(p.url)
          const details = await fetchDetails.json()

          results.push({
            name: p.name,
            url: p.url,
            image: details.sprites.back_default,
            type: details.types[0].type.name
          })

        }
        setPokemon(results)

      } catch (error) {
        console.error('Error buscando Pokes:', error)

     
      } finally {
        setLoading(false)
      }
    } 
    fetchData()
  }, [page])
  
  
  return (
    
    <div className="bg-emerald-50 p-8 min-h-screen">
      <h1 className="text-center text-3xl font-bold mb-8 bitcount-title" >POKEDEX</h1>
      {loading && (
        <div className="flex justify-center items-center ">
          <span className="loader"></span>
        </div>
      )}

      <div className="bg-emerald-50 xl grid grid-cols-2 md:grid-cols-4 gap-5 rounded-xl p-10 min-w-64 ">
        
        {pokemon.map(p => (
          <div className='flex flex-col bg-sky-100 text-center rounded-xl content-center hover:shadow-xl pb-6  transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 '
            key={p.name}> 
            <img className='content-center m-5  bg-radial from-amber-50% to-blue-500 rounded-xl ' src={p.image} alt={p.name} />
            <p className="font-bold text-black bitcount-title">{p.name}</p>
            <p className="font-bold text-black bitcount-title">{p.type}</p>

          </div>

        ))}

      </div>
      <div className="flex justify-center items-center gap-6 mt-8  w-full">
        <button className='bg-black rounded-xl text-white px-6 py-3 disabled:opacity-50  transition-all duration-300 hover: shadow-xl hover:-translate-y-1 bitcount-title'
          onClick={() => setPage(page - 1)} disabled={page === 0}>Prev</button>
        <span className="bg-black rounded-xl text-white px-6  py-3 font-semibold bitcount-title"
        >Page: {page + 1}</span>
        <button className="bg-black rounded-xl px-6 py-3 text-white transition-all duration-300 hover: shadow-xl hover:-translate-y-1 bitcount-title"
          onClick={() => setPage(page + 1)}>Next</button>
      </div>

    </div>
  );
}

export default App