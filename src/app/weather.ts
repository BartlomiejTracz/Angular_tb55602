import { Service } from '@angular/core';

export interface WeatherData{
    id: number,
    city: string,
    country: string,
    temperature: number,
}
@Service()
export class Weather {
    private readonly locationStub: WeatherData[]=[
        {
            id: 1,
            city: 'Szczecin',
            country: 'Poland', 
            temperature: 21,
        },
        {
            id: 2,
            city: 'Przecaław',
            country: 'Poland', 
            temperature: 21,
        },
        {
            id: 3,
            city: 'Salty Springs',
            country: 'Fortnite', 
            temperature: 37,
        },
    ]

    getLocations(): WeatherData[] {
        return this.locationStub;
    }

    getLocationById(id: number): WeatherData | undefined {
        return this.locationStub.find((loc) => loc.id === id);
    }
}
