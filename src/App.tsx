import { useEffect, useState } from "react"
import './App.css'



const API_URL = import.meta.env.VITE_POKE_API

const limit = 20

interface Pokemon {
  name: string
  url: string
  image: string
  type: string
  ability: string
  height: number
  weight: number
  hp: number
  attack: number
  defense: number
  specialAttack: number
  specialDefense: number
  speed: number

}

type statsName = 'hp' | 'attack' | 'defense' | 'special-attack' | 'special-defense' | 'speed'

interface PokemonStats {
  base_stat: number
  stat: {
    name: statsName
  }
}

function getStatsName(stats: PokemonStats[], name: statsName): number {
  const stat = stats.find(s => s.stat.name === name)
  return stat ? stat.base_stat : 0
}




function App() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([])
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedPoke, setSelectedPoke] = useState<Pokemon | null>(null)


  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        setPokemon([])

        const response = await fetch(`${API_URL}pokemon?limit=${limit}&offset=${page * limit}`)
        const data = await response.json()

        const results: Pokemon[] = []

        for (const p of data.results) {
          const fetchDetails = await fetch(p.url)
          const details = await fetchDetails.json()


          results.push({
            name: p.name,
            url: p.url,
            image: details.sprites?.back_default ?? '',
            type: details.types?.[0].type?.name ?? 'unknown',
            ability: details.abilities?.[0].ability.name ?? 'unknown',
            height: details.height,
            weight: details.weight,

            hp: getStatsName(details.stats, 'hp'),
            attack: getStatsName(details.stats, 'attack'),
            defense: getStatsName(details.stats, 'defense'),
            specialAttack: getStatsName(details.stats, 'special-attack'),
            specialDefense: getStatsName(details.stats, 'special-defense'),
            speed: getStatsName(details.stats, 'speed')

          })

        }
        setPokemon(results)

      } catch (err) {
        setError('Error buscando Pokes:')



      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [page])





  if (selectedPoke) {
    return (
      <div className="justify-center justify-items-center font-bold">

         <div className="xl grid grid-cols-1  gap-5 rounded-xl p-10 min-w-64 " >
        
        <div className=' bg-sky-100 text-start rounded-xl content-center hover:shadow-xl pb-6  transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 w-70 pl-5'>

          <div className="flex justify-center">

         <h1 className=" p-5 text-xl bitcount-title">{selectedPoke.name}</h1>

          </div>

          <div className="flex justify-center ">

        <img className=' w-full m-8  bg-radial from-amber-50% to-blue-500 rounded-xl'src={selectedPoke.image} alt={selectedPoke.name} />
          </div>

          <div className="flex gap-2">
           <strong className="bitcount-title">TYPE: </strong> 
           <p className="bitcount-title"> {selectedPoke.type}</p>

          </div>

          <div className="flex gap-2">
            <strong className="bitcount-title">HP:</strong>
            <p className="bitcount-title">{selectedPoke.hp}</p>

          </div>

          <div className="flex gap-2">

            <strong className="bitcount-title">ATTACK</strong>
            <p className="bitcount-title">{selectedPoke.attack}</p>
          </div>

          <div className="flex gap-2">

            <strong className="bitcount-title">DEFENSE</strong>
            <p className="bitcount-title">{selectedPoke.defense}</p>
          </div>

         <div className="flex gap-2">
          
            <strong className="bitcount-title">SPECIAL ATTACK: </strong>
            <p className="bitcount-title">{selectedPoke.specialAttack}</p>
          </div> 

          <div className="flex gap-2">

            <strong className="bitcount-title">SPECIAL DEFENSE: </strong> 
            <p className="bitcount-title">{selectedPoke.specialDefense}</p>
          </div>

          <div className="flex gap-2">
            <strong className="bitcount-title">SPEED: </strong> 
            <p className="bitcount-title">{selectedPoke.hp}</p>

          </div>
        </div>
      </div> 
      <div className="flex justify-start w-full pl-5 pb-5 " >
        <button className='bg-black rounded-xl px-6 py-3 text-white transition-all duration-300 hover: shadow-xl hover:-translate-y-1 bitcount-title' onClick={() => setSelectedPoke(null)}>
          BACK
        </button>
      </div>
      </div>
    )
  }


  return (

    <div className="bg-emerald-50 p-8 min-h-screen">
      <h1 className="text-center text-3xl font-bold mb-8 bitcount-title" >POKEDEX</h1>
      {loading && (
        <div className="flex justify-center items-center ">
          <span className="loader"></span>
        </div>

      )}
      {error && <p>{error}</p>}


      <div className="bg-emerald-50 xl grid grid-cols-2 md:grid-cols-4 gap-5 rounded-xl p-10 min-w-64 ">


        {pokemon.map(p => (
          <div className='flex flex-col bg-sky-100 text-center rounded-xl content-center hover:shadow-xl pb-6  transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 '
            key={p.name} onClick={() => setSelectedPoke(p)}>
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
      )

    </div>

  );


}

export default App