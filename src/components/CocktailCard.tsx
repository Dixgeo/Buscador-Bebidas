import { useState } from "react";
import type { Favourite } from "../stores/recipeSlice";
import { useAppStore } from "../stores/useAppStore";
import { useLocation } from "react-router-dom";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { useEffect } from "react";
import { getCocktailById } from "../services/RecipeService";
import styles from '../views/IndexPage.module.css'

export default function CocktailCard({ item }: { item: Favourite }) {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const favourites = useAppStore((state) => state.favourites)
  const [isCocktailModalOpen, setIsCocktailModalOpen] = useState(false)
  const [cocktailData, setCocktailData] = useState<any>(null)
  const [ingredients, setIngredients] = useState<string[]>([])
  const handleClick = () => {
    setIsCocktailModalOpen(true)
    getCocktailById(item.id).then((data) => setCocktailData(data))
  }
  const handleCloseModal = () => {
    setIsCocktailModalOpen(false)
  }

  useEffect(() => {
    if (cocktailData) {
      const drinks = cocktailData?.drinks?.[0]
      const ingredients = drinks ? (Object.entries(drinks)
        .filter(([key, value]) => key.startsWith('strIngredient') && value != null && value !== '')
        .map(([, value]) => value as string))
      : []
      setIngredients(ingredients)
    }
  }, [cocktailData])

  return (
    <div key={item.id} className="bg-gray-600/50 p-4 rounded-md shadow-md flex flex-col items-center justify-center">   
      <h2 className="text-lg font-extrabold text-center text-white">{item.name}</h2>
      {item.image && <button className=" text-white p-2 rounded-md mt-4 cursor-pointer" onClick={handleClick}><img src={item.image} alt={item.name} className="w-full h-full object-cover rounded" /></button>}
      <Dialog open={isCocktailModalOpen} onClose={handleCloseModal} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-black/50" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel className={`${styles.DialogPanel} w-auto h-auto rounded-2xl bg-blend-soft-light p-6 shadow-xl`}>
            <DialogTitle className="text-lg font-bold text-white">Cocktail</DialogTitle>
                <section className="flex flex-col items-center justify-between bg-gray-700/50 p-4 rounded-md">
                    <h2 className="text-lg font-extrabold text-center text-white">{item.name}</h2>
                    
                      <img src={item.image} alt={item.name} className="w-50 h-50 object-cover rounded-4xl mt-4" />
                      <div>
                          <p className="text-white font-extrabold text-lg underline">Ingredients</p>
                          <ul className="text-white list-disc list-inside">{ingredients.length > 0 ? ingredients.map((ingredient: string) => <li key={ingredient}>{ingredient}</li>) : 'No ingredients available'}</ul>
                      </div>
                      <div>
                          <p className="text-white font-extrabold text-lg underline">Instructions</p>
                          <p className="text-white">{cocktailData?.drinks?.[0]?.strInstructions ?? 'No instructions available'}</p>
                      </div>
                    
                </section>
          </DialogPanel>
        </div>
      </Dialog>
      {isHome  && !favourites.some((f) => f.id === item.id) ? <button className="bg-blue-800 text-white p-2 rounded-md mt-4 cursor-pointer" onClick={() => useAppStore.getState().addToFavourites(item)}>Add to Favourite</button> : <button className="bg-blue-800 text-white p-2 rounded-md mt-4 cursor-pointer" onClick={() => useAppStore.getState().removeFromFavourites(item)}>Remove from Favourite</button>}
    </div>
  )
}
