import { create } from 'zustand';
import { recipeSlice, type RecipeSliceProps } from './recipeSlice';

export const useAppStore = create<RecipeSliceProps>((...a) => recipeSlice(...a));