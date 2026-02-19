import { useState } from "react";
import axios from "axios";

export interface CocktailOption {
    id: string
    name: string
    image: string
}

export default function useCocktail() {
    const [cocktails, setCocktails] = useState<CocktailOption[]>([]);

    const fetchCocktails = async (ingredient: string) => {
        try {
            const ingredientResponse = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/search.php?i=${ingredient}`);
            const data = ingredientResponse.data;
            const ingredientName = data.ingredients?.[0]?.strIngredient ?? '';
            const cocktailData = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/filter.php?i=${ingredientName || ingredient}`);
            const drinks = cocktailData.data.drinks ?? [];
            const list: CocktailOption[] = drinks.map((d: { idDrink: string; strDrink: string; strDrinkThumb: string }) => ({
                id: d.idDrink,
                name: d.strDrink,
                image: d.strDrinkThumb ?? '',
            }));
            setCocktails(list);
        } catch (error) {
            setCocktails([]);
        }
    };
    const fetchCocktailsByCategory = async (category: string) => {
        try {
            const categoryResponse = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=${category}`);
            const data = categoryResponse.data;
            const drinks = data.drinks ?? [];
            const list: CocktailOption[] = drinks.map((d: { idDrink: string; strDrink: string; strDrinkThumb: string }) => ({
                id: d.idDrink,
                name: d.strDrink,
                image: d.strDrinkThumb ?? '',
                
            }));
            setCocktails(list);
        } catch (error) {
            setCocktails([]);
        }
    };

    const setSelectedCocktail = (cocktail: CocktailOption) => {
        setCocktails([cocktail]);
    };
    
    return { fetchCocktails, fetchCocktailsByCategory, cocktails, setSelectedCocktail };
}
