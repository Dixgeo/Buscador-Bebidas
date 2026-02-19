import Header from "../components/Header"
import { Outlet } from "react-router-dom"
import styles from './Layout.module.css'
import type { CocktailOption } from '../hooks/useCocktail'

type LayoutProps = {
    fetchCocktails: (ingredient: string) => void
    setIngredient: (ingredient: string) => void
    setSelectedCocktail: (value: string) => void
    selectedCocktail: string
    cocktails: CocktailOption[]
}

export default function Layout({ fetchCocktails, setIngredient, setSelectedCocktail, selectedCocktail, cocktails }: LayoutProps) {
    return (
        <>
            <div className={styles.body}>
                <Header fetchCocktails={fetchCocktails} setIngredient={setIngredient} setSelectedCocktail={setSelectedCocktail} selectedCocktail={selectedCocktail} cocktails={cocktails} />
                <Outlet />
            </div>
        </>
    )
}
