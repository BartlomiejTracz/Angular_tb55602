import { Component, Input, inject } from '@angular/core';
import { Random as RandomService } from '../random';

@Component({
  selector: 'app-random',
  imports: [],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class Random {
  private randomService = inject(RandomService);

  @Input() max: number = 10;
  currentNumber: number | null = null;

  generate(): void {
    this.currentNumber = this.randomService.getRandomNumber(this.max);
  }

  isLowerOrEqualHalf(): boolean {
    return this.currentNumber !== null && this.currentNumber <= 0.5 * this.max;
  }
}