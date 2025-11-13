import { type Skydive } from "../services/skydiveService";

const SkydiveCard = ({
  jumpNumber,
  date,
  location,
  aircraftRegistration,
  equipment,
  altitude,
  freefall,
  comment,
}: Skydive) => {
  console.log("debug");
  return (
    <div className="bg-white rounded-xl shadow-md p-4 mb-4">
      <h2 className="text-xl font-semibold mb-2">
        Skydive # {jumpNumber} - {new Date(date).toLocaleDateString()}{" "}
      </h2>
      <b>Location:</b> {location.name}
      <br />
      <b>Aircraft:</b> {aircraftRegistration.registration}
      <br />
      <b>Equipment:</b> {equipment.model}
      <br />
      <b>Altitude:</b> {altitude}
      <br />
      <b>Freefall:</b> {freefall}
      <br />
      <b>Comment:</b> {comment}
    </div>
  );
};

export default SkydiveCard;
