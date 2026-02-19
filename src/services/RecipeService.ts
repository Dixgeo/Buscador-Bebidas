import axios from "axios";

export async function getCategories() {
    const response = await axios.get('https://www.thecocktaildb.com/api/json/v1/1/list.php?c=list');
    return response.data;
}
export async function getCocktail(id: string) {
    console.log("string", id);
    const response = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${id}`);
    console.log("response", response.data);
    return response.data;
}
export async function getIngredients() {
    const response = await axios.get('https://www.thecocktaildb.com/api/json/v1/1/list.php?i=list');
    return response.data;
}
export async function getCocktailById(id: string) {
    const response = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`);
    console.log("response", response.data);
    return response.data;
}