import { useAppStore } from "../stores/useAppStore";
import CocktailCard from "../components/CocktailCard.tsx";

export default function FavouritePage() {
  const favourites = useAppStore((state) => state.favourites)
  const hideGrid = favourites.length === 0
  return (
    <>
      <div className="container mx-auto">
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 justify-center items-center py-12 ${hideGrid ? 'hidden' : ''}`}>
          {favourites.map((item) => (
            <CocktailCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </>
  )
}
