import React, { useState } from "react";
import "./Country.css";

const Country = ({ cntr , handleVisitedCountries}) => {
  const [visited, setVisited] = useState(false);

  const handleClick = () => {
    if (visited) {
      setVisited(false);
    } 
    else setVisited(true);
    handleVisitedCountries(cntr.name.common);
  };

  return (
    <div className={`${visited ? `country-visited` : `country`}`}>
      <p>Name:{cntr.name.common}</p>
      <div>
        <img src={cntr.flags.flags.png} alt={cntr.flags.flags.png} />
      </div>
      <button onClick={handleClick}>
        {visited ? "Visited" : "Not Visited"}
      </button>
    </div>
  );
};

export default Country;
