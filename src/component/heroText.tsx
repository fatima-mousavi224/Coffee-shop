const secondImage = "public/vector.svg";
export default function HeroText () {
    return (
        <>
        <div className="m-auto w-2xl pt-3">
        <img
          className="absolute top-11 right-88 h-2xl w-sm -z-20"
          src={secondImage}
          alt="this photo is the second image"
        />
        <h1 className="text-[#FEF7EE] text-5xl pt-22 font-bold text-center z-1">
          Our Collection
        </h1>
        <p className="text-center text-[#4D5562] text-2xl font-medium pt-3">
          Introducing our Coffee Collection, a selection of unique coffees from
          different roast types and origins, expertly roasted in small batches
          and shipped fresh weekly.
        </p>
        <div className="flex justify-center mt-8">
          <button className="bg-[#6F757C] px-6 py-3 text-[#FEF7EE] text-xl rounded-2xl font-medium">
            All Products
          </button>
          <button className="text-[#FEF7EE] text-xl px-6 py-3">
            Available Now
          </button>
        </div>
      </div>
        </>
    )
}