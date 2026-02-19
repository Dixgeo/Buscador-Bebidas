import { BrowserRouter, Routes, Route } from 'react-router-dom'
import IndexPage from './views/IndexPage.tsx'
import FavouritePage from './views/FavouritePage.tsx'
import Layout from './layouts/Layout.tsx'
import useCocktail from './hooks/useCocktail.ts'
import { useState } from 'react'

export default function AppRouter() {
    const { fetchCocktails, cocktails, fetchCocktailsByCategory } = useCocktail()
    const [, setIngredient] = useState('')
    const [selectedCocktail, setSelectedCocktail] = useState('')
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout fetchCocktails={fetchCocktails} setIngredient={setIngredient} setSelectedCocktail={setSelectedCocktail} selectedCocktail={selectedCocktail} cocktails={cocktails} />}>
                    <Route path="/" element={<IndexPage fetchCocktails={fetchCocktails} cocktails={cocktails} fetchCocktailsByCategory={fetchCocktailsByCategory} selectedCocktail={selectedCocktail} />} />
                    <Route path="/favourite" element={<FavouritePage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
