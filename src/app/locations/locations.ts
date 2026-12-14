import { Component, inject, OnInit } from '@angular/core';
import { Weather, WeatherData } from '../weather';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-locations',
  styleUrl: './locations.css',
  templateUrl: './locations.html',
})
export class Locations implements OnInit{
  private weatherService = inject(Weather);
  locations: WeatherData[] = [];

  ngOnInit(): void {
    this.locations = this.weatherService.getLocations();
  }
}
