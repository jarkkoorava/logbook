import { useEffect, useState } from "react";
import skydiveService, { type Skydive } from "./services/skydiveService";
import SkydiveCard from "./components/SkydiveCard";
import { v4 as uuidv4 } from "uuid";

const App = () => {
  const [skydives, setSkydives] = useState<Skydive[]>([]);

  useEffect(() => {
    skydiveService
      .getAll()
      .then((data) => {
        setSkydives(data);
        console.log("Got skydives", data)
      })
      .catch((err) => {
        console.error("Error getting skydives", err);
      });
  }, []);

  const skydivesToRender = skydives.map((skydive) => (
    <SkydiveCard 
      key={uuidv4()} 
      id={skydive.id}
      jumpNumber={skydive.jumpNumber}
      date={skydive.date}
      altitude={skydive.altitude}
      freefall={skydive.freefall}
      formationSize={skydive.formationSize}
      location={skydive.location}
      equipment={skydive.equipment}
      aircraftRegistration={skydive.aircraftRegistration}     
      />
  ));

  return (
    <>
      <h1>Skydives:</h1>
      {skydivesToRender}
    </>
  );
};

export default App;
