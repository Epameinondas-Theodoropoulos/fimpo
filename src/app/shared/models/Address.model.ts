
export interface Address {
  address: string;
  city: string;
  postalCode: string;
  coordinates: {
    lat: number;
    lon: number;
  };
}
