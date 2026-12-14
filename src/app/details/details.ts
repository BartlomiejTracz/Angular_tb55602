import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Weather, WeatherData } from '../weather';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details implements OnInit {
  private route = inject(ActivatedRoute);
  private weatherService = inject(Weather);

  location?: WeatherData;

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      this.location = this.weatherService.getLocationById(id);
    });
  }
}