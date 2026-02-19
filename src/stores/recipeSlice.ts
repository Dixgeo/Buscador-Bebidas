import { type StateCreator } from 'zustand';
import { getCategories } from '../services/RecipeService';

export type Category = {
    strCategory: string;
}

export type Favourite = {
    id: string;
    name: string;
    image: string;
}

export type RecipeSliceProps = {
    categories: Category[];
    favourites: Favourite[];
    fetchCategories: () => Promise<void>;
    addToFavourites: (item: Favourite) => void;
    removeFromFavourites: (item: Favourite) => void;
}

export const recipeSlice: StateCreator<RecipeSliceProps> = (set) => ({
    categories: [],
    favourites: [],
    fetchCategories: async () => {
        const data = await getCategories();
        set({ categories: data.drinks ?? [] });
    },
    addToFavourites: (item) =>
        set((state) => ({ favourites: [...state.favourites, item] })),
    removeFromFavourites: (item) =>
        set((state) => ({ favourites: state.favourites.filter((f) => f.id !== item.id) })),
});