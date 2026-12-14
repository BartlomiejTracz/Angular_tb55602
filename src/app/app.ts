// import { Component, signal } from '@angular/core';
// import { RouterOutlet, RouterLink } from '@angular/router';
// import { Random } from './random/random';
// import { List } from './list/list';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet, Random, List, RouterLink],
//   templateUrl: './app.html',
//   styleUrl: './app.css',
// })
// export class App {
//   protected readonly title = signal('tb55602');
//   myCustomText: string = 'new random string';
// }

import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Aplikacja Meteorologiczna';
}