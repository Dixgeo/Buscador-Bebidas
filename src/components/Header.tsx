import { NavLink, useLocation } from "react-router-dom"
import styles from './Header.module.css'
import type { CocktailOption } from '../hooks/useCocktail'
import { useAppStore } from "../stores/useAppStore"
import { getCocktail } from "../services/RecipeService"
import swal from 'sweetalert2'

type HeaderProps = {
    fetchCocktails: (ingredient: string) => void
    setIngredient: (ingredient: string) => void
    setSelectedCocktail: (value: string) => void
    selectedCocktail: string
    cocktails: CocktailOption[]
}

export default function Header({ fetchCocktails, setIngredient, setSelectedCocktail, selectedCocktail, cocktails }: HeaderProps) {
    const location = useLocation()
    const isHome = location.pathname === '/'

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.target as HTMLFormElement)
        const ingredient = formData.get('ingredient') as string
        setIngredient(ingredient)
        fetchCocktails(ingredient)
    }
    const handleAddToFavourites = () => {
        if (selectedCocktail) {
        getCocktail(selectedCocktail).then((data: any) => useAppStore.getState().addToFavourites({id: selectedCocktail, name: selectedCocktail, image: (data.drinks[0].strDrinkThumb ?? '') || ''}))
    } else {
        swal.fire({
            title: 'Error',
            text: 'Please select a cocktail',
            icon: 'error',
            confirmButtonText: 'OK'
        })
    }
    }

    return (
        <>
            <header className={styles.body}>
                <div className="container mx-auto px-5 py-12">
                    <div className="flex items-center justify-between">
                        <div>
                            <img src="/logo.svg" alt="logo" className="w-16 h-16" />
                        </div>
                        <nav className="flex items-center gap-4">
                            <NavLink to="/" className={location.pathname === '/' ? 'text-amber-500 font-bold' : 'text-gray-300 font-bold'}>Home</NavLink>
                            <NavLink to="/favourite" className={location.pathname === '/favourite' ? 'text-amber-500 font-bold' : 'text-gray-300 font-bold'}>Favourite</NavLink>
                        </nav>
                    </div>
                    {isHome && (
                        <form className="md:w-1/2 2xl:w-1/3 bg-orange-400 my-32 p-10 rounded-lg shadow space-y-6" onSubmit={handleSubmit}>
                            <div className="flex flex-col items-center gap-2">
                                <div className="space-y-4">
                                    <label htmlFor="ingredient" className="text-white font-extrabold uppercase text-lg block">
                                        Ingredient
                                        <input className="p-2 rounded-md bg-white text-black w-full" type="text" placeholder="Buscar" id="ingredient" name="ingredient" onChange={(e) => setIngredient(e.target.value)} />
                                    </label>
                                </div>
                            </div>
                            <div className="flex flex-col items-center justify-center gap-2">
                                <div className="space-y-4">
                                    <label htmlFor="cocktail" className="text-white font-extrabold uppercase text-lg block">
                                        Cocktail
                                        <select className="p-2 rounded-md bg-white text-black w-full" id="cocktail" name="cocktail" value={selectedCocktail} onChange={(e) => setSelectedCocktail(e.target.value)}>
                                            <option value="">-- Selecciona un cocktail --</option>
                                            {cocktails.map((item) => (
                                                <option key={item.id} value={item.name}>{item.name}</option>
                                            ))}
                    
                                        </select>
                                    </label>
                                </div>
                            </div>
                            <div className="flex flex-row   items-center justify-between gap-2">
                                <input type="submit" className="bg-orange-800 text-white p-2 rounded-md" value="Buscar" />
                                <button className="bg-orange-800 text-white m-4 p-2 rounded-md" onClick={handleAddToFavourites}>Añadir a favoritos</button>
                            </div>
                        </form>
                    )}
                </div>
            </header>
        </>
    )
}
