import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-guess-number',
  standalone: true,
  imports: [
    CommonModule, FormsModule, ButtonModule
  ],
  templateUrl: './guess-number.component.html',
  styleUrl: './guess-number.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuessNumberComponent implements OnInit {
  level = signal(1); // 1 - easy, 1++ - hard
  instructions = computed(() =>
    this.level() === 1
      ? "Easy mode: Guess a number between 1 and 10"
      : "Hard mode: Guess a number between 1 and 1000"
  );
  attempts = signal(3);
  secretNumber: number = 0;
  userGuess = signal(0);
  feedback: string = '';


  ngOnInit(): void {
    this.startGame();
  }
  startGame() {
    this.attempts.set(this.level() === 1 ? 3 : 10);
    this.secretNumber = this.getRandomInt(1, this.level() === 1 ? 10 : 1000);
    this.feedback = '';
    this.userGuess.set(0);
  }


  getRandomInt(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  playGuess() {
    if (this.userGuess() == this.secretNumber) {
      this.feedback = `Congratulations! You've guessed the number!`;
    }
    else if (this.userGuess() < this.secretNumber) {
      this.attempts.update((value) => value - 1);
      this.feedback = `Too low! You have ${this.attempts()} attempts left.`;
    }
    else if (this.userGuess() > this.secretNumber) {
      this.attempts.update((value) => value - 1);
      this.feedback = `Too high! You have ${this.attempts()} attempts left.`;
    }
    if (this.attempts() === 0 && this.userGuess() !== this.secretNumber) {
      this.feedback = `Game over! You've run out of attempts. The secret number was ${this.secretNumber}.`;
    }
  }
}
