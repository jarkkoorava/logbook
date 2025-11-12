import axios from "axios";

const baseUrl = "http://localhost:3001/api/skydives";

export interface Skydive {
  id: number;
  jumpNumber: number;
  date: string;
  altitude: number;
  freefall: number;
  deploymentAltitude?: number | null;
  formationSize: number;
  comment?: string;
  location: { name: string };
  equipment: { model: string };
  aircraftRegistration: {
    registration: string;
    aircraft: { model: string };
  };
}

const getAll = async (): Promise<Skydive[]> => {
  const response = await axios.get(baseUrl);
  return response.data;
};

export default { getAll };
