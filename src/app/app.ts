import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { FormControl, ReactiveFormsModule, FormGroup, Validators, FormsModule, NgForm } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';
import { CurrencyConvertorPipe } from './pipe/currency-convertor-pipe';
import { Product } from './services/product';
import { User } from './Interface/client';
import { Profile } from './profile/profile';

@Component({
  selector: 'app-root',
  imports: [ Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  

}
