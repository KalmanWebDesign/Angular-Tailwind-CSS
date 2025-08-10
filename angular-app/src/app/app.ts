import { Component, signal } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Hero } from './hero/hero';
import { Stays } from './stays/stays';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Hero,
    Stays
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-app');
}
