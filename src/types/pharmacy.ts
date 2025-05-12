
export interface Pharmacy {
  id: string;
  name: string;
  distance: string;
  closingTime: string;
  address?: string;
  hasAllMedications?: boolean;
  status: string;
  isGuardDuty: boolean;
  lat: number;
  lng: number;
}
