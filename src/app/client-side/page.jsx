"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const Page = () => {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  const fetchData = async () => {
    const response = await fetch(
      "https://restcountries.com/v3.1/independent?status=true ",
      {
        method: "GET",
      }
    );

    const data = await response.json();
    setCountries(data);
  };
  console.log(countries);
  useEffect(() => {
    fetchData();
  }, []);
  const filteredCountries = countries?.filter((country) => {
    return country.name.official.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div>
      <div className="p-6  ">Flags of the World</div>
      <input
        placeholder="Country name..."
        value={search}
        type="text"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="w-screen flex justify-center">
        <div className="flex justify-center flex-wrap gap-4 w-(1300px)">
          {filteredCountries.length === 0 ? (
            <div>NOT FOUND</div>
          ) : (
            filteredCountries.map((country, index) => {
              return (
                <Link key={index} href={country.name.official}>
                  <div className="shadow-md rounded-xl border-24px">
                    <div key={index} className="w-[500px] h-[300px]">
                      <img
                        src={country.flags.png}
                        className="w-full h-full"
                      ></img>
                      <div> {country.name.official}</div>
                    </div>
                  </div>
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Page;
