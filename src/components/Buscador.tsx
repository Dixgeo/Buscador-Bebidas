    
export default function Buscador() {
  return (
    <>
        <div className="container mx-auto">
            <section className="flex items-center bg-amber-500 p-4 rounded-md justify-left gap-4 px-12">
                <input type="text" placeholder="Buscar" className="w-full p-2 rounded-md bg-white" />
                <button className="bg-blue-500 text-white p-2 rounded-md">Buscar</button>
            </section>
        </div>
    </>
  )
}
