import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Weather, WeatherData } from '../weather';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [
    RouterLink,
    MatExpansionModule,
    MatBadgeModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './locations.html',
  styleUrl: './locations.css'
})
export class Locations implements OnInit {
  private weatherService = inject(Weather);
  locations: WeatherData[] = [];

  ngOnInit(): void {
    this.locations = this.weatherService.getLocations();
  }
}

// <h2>Dostępne lokalizacje</h2>

// <mat-accordion displayMode="default" togglePosition="after">
//   @for (loc of locations; track loc.id) {
//     <mat-expansion-panel>
//       <mat-expansion-panel-header>
//         <mat-panel-title>
//           <span [matBadge]="loc.id" matBadgeOverlap="false" matBadgeSize="small">
//             {{ loc.city }}
//           </span>
//         </mat-panel-title>
//         <mat-panel-description>
//           {{ loc.country }}
//         </mat-panel-description>
//       </mat-expansion-panel-header>

//       <p>Otwórz podgląd pomiarów dla stacji: {{ loc.city }}.</p>
//       <a mat-stroked-button [routerLink]="['/details', loc.id]">
//         <mat-icon>cloud</mat-icon>
//         Sprawdź pogodę
//       </a>
//     </mat-expansion-panel>
//   } @empty {
//     <p>Brak dostępnych lokalizacji.</p>
//   }
// </mat-accordion>