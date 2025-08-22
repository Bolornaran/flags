"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const Page = () => {
  const [country, setCountry] = useState([]);
  const params = useParams();
  const countryName = params.CountryName;
  const fetchData = async () => {
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${countryName}`
    );
    const data = await response.json();
    setCountry(data);
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
    <Link href="/client-side">BACK</Link>
    <div>
      <div className="text-3xl ">{country[0]?.name.official}</div>
      <div>
        <div className="flex">
          <img className="p-10 w-150" src={country[0]?.flags.png} alt="" />
          <div>
            <div className="text-gray-600">Capital:</div>
            <span>{country[0]?.capital}</span>
            <div className="text-gray-600">Population:</div>
            <span>{country[0]?.population}</span>
            <div className="text-gray-600">Continents:</div>
            <span>{country[0]?.continents}</span>
            <div className="text-gray-600">Area:</div>
            <span>{country[0]?.area}</span>
            <div className="text-gray-600">Maps:</div>
            <span>{country[0]?.maps.googleMaps}</span>
          </div>
        </div>
      </div>
    </div>
    </div>
    

  );
};
export default Page;
