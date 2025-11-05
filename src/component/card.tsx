import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import Popular from "./popular";

type Coffee = {
  id: number;
  name: string;
  image: string;
  price: string;
  popular?: boolean;
  available?: boolean;
  rating?: number | string;
};

export default function Cards() {
  const [coffees, setCoffees] = useState<Coffee[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCards() {
      try {
        const res = await fetch(
          "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json",
          { signal: controller.signal }
        );

        if (!res.ok) throw new Error("Failed to fetch coffees");

        const data: Coffee[] = await res.json();
        setCoffees(data);
      } catch (err: unknown) {
        if (err instanceof Error) {
          if (err.name !== "AbortError") setError(err.message);
        } else {
          setError(String(err));
        }
      }
    }

    fetchCards();
    return () => controller.abort();
  }, []);

  if (error)
    return <p className="text-center text-red-500 text-lg">{error}</p>;

  return (
    <div className="grid grid-cols-3 gap-y-10 px-20 py-14 justify-items-center">
      {coffees.map((coffee) => (
        <div key={coffee.id} className="relative">
          <img
            src={coffee.image}
            className="w-80 h-50 rounded-2xl object-cover"
            alt={coffee.name}
          />

          {(coffee.name === "Cappuccino" ||
            coffee.name === "House Coffee") && <Popular />}

          <div>
            <div className="flex justify-between pt-5">
              <p className="text-[#FEF7EE] text-xl font-medium">
                {coffee.name}
              </p>

              <span className="bg-[#BEE3CC] text-[#111315] px-4 py-1 rounded-lg text-lg font-bold">
                {coffee.price}
              </span>
            </div>

            <p className="text-sm flex items-center gap-2 pt-1">
              {coffee.rating ? (
                typeof coffee.rating === "string" ? (
                  <span className="text-[#ED735D] font-bold text-lg">
                    Sold out
                  </span>
                ) : (
                  <>
                    <Star fill="#F6C768" color="#F6C768" />
                    <span className="text-[#FEF7EE] text-base font-bold">
                      {coffee.rating}
                    </span>
                    <span className="text-[#6F757C] text-base font-medium">
                      ({Math.floor(Math.random() * 200) + 20} votes)
                    </span>
                  </>
                )
              ) : (
                <>
                  <Star color="#4D5562" strokeWidth={2} />
                  <span className="text-[#4D5562] font-medium text-base">
                    No rating
                  </span>
                </>
              )}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
