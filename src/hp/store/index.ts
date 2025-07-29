import { create } from 'zustand'
import type { Pokemon } from '../type'

type PokemonState = {
  pokemon: Pokemon | null
  setPokemon: (pokemonData: Pokemon) => void
}

const usePokemonStore = create<PokemonState>((set) => ({
  pokemon: null,
  setPokemon: (pokemonData: Pokemon) => set({ pokemon: pokemonData }),
}))

export default usePokemonStore
