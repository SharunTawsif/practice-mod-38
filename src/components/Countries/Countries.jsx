import React, { use, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css";

const Countries = ({ countriesPromise }) => {

  const [visitedCountries, setVisitedCountries] = useState([]);

  const handleVisitedCountries = (cntr) => {
    console.log("Handle visited country clicked", cntr)
    const newVisitedCountries = [...visitedCountries, cntr];
    setVisitedCountries(newVisitedCountries);

  }


  const countriesData = use(countriesPromise);
  console.log(countriesData);
  return (
    <div>
      <h1>In the Countries: {countriesData.countries.length}</h1>
      <h2>Total Country Visited: {visitedCountries.length} </h2>
      <ol>
        {
          visitedCountries.map(xsx => <li>{xsx}</li>)
        }
      </ol>
      <div className="countries">
        {
        countriesData.countries.map((cntr) => <Country cntr={cntr} handleVisitedCountries={handleVisitedCountries}></Country>)
        }
      </div>
    </div>
  );
};

export default Countries;
