import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import type { CocktailOption } from '../hooks/useCocktail'
import { useAppStore } from '../stores/useAppStore'
import { useState, useEffect } from 'react'
import CategoriesCard from '../components/CategoriesCard'
import styles from './IndexPage.module.css'
import { getIngredients } from '../services/RecipeService'
import CocktailCard from '../components/CocktailCard'

type IndexPageProps = {
    fetchCocktails: (ingredient: string) => void
    cocktails: CocktailOption[]
    fetchCocktailsByCategory: (category: string) => void
    selectedCocktail: string
}

export default function IndexPage({ fetchCocktailsByCategory, cocktails }: IndexPageProps) {
    useEffect(() => {
        getIngredients().then((data: any) => console.log("ingredients", data))
    }, [])

    const categories = useAppStore((state) => state.categories)
    const fetchCategories = useAppStore((state) => state.fetchCategories)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const handleOpenModal = async () => {
        await fetchCategories()
        setIsModalOpen(true)
    }
    const handleCloseModal = () => {
        setIsModalOpen(false)
    }
    const handleSelectCategory = (category: string) => {
        setIsModalOpen(false)
        fetchCocktailsByCategory(category)
    }
    return (
        <div className="container mx-auto flex flex-col justify-center items-center pt-12">
            <button className="bg-orange-400 font-bold w-full text-white p-2 rounded-md mt-4 cursor-pointer" onClick={handleOpenModal}>Categorías</button>
            <Dialog open={isModalOpen} onClose={handleCloseModal} className="relative z-50">
                <DialogBackdrop className="fixed inset-0 bg-black/50" />
                <div className="fixed inset-0 flex items-center justify-center p-4">
                    <DialogPanel className={`${styles.DialogPanel} w-200 h-200 rounded-2xl bg-blend-soft-light p-6 shadow-xl`}>
                        <DialogTitle className="text-lg font-bold text-gray-900">Categorías</DialogTitle>
                        <div className={`grid grid-cols-2 gap-4 justify-center items-center py-10 h-170 overflow-y-auto scroll-smooth ${styles.scrollbar} pl-25`}>
                            {categories.map((cat) => (
                                    <CategoriesCard key={cat.strCategory} category={cat} handleSelectCategory={handleSelectCategory} />
                            ))}
                        </div>
                    </DialogPanel>
                </div>
            </Dialog>
            {cocktails.length === 0 ? <div className="text-center text-gray-500">No cocktails found</div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 justify-center items-center py-12">
            {cocktails.map((item) => (
                    <CocktailCard key={item.id} item={item} />
            ))}
            </div>}
        </div>
    )
}
