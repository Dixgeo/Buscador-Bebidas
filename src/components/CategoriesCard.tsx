import type { Category } from "../stores/recipeSlice";

export default function CategoriesCard({ category, handleSelectCategory }: { category: Category, handleSelectCategory: (category: string) => void }) {
  return (
    <div key={category.strCategory} className="text-gray-700">
        <section className="flex flex-col gap-2 justify-center items-center size-40 bg-gray-700/50 m-5 border-white border-2 rounded-md cursor-pointer" onClick={() => handleSelectCategory(category.strCategory)}>
            <h2 className="text-lg font-extrabold text-center text-white">{category.strCategory}</h2>
        </section>
    </div>
  )
}
