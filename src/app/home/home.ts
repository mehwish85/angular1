import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  users = [
    {
      id:1,
      name:'Anol',
      age:28,
      email:'test@test.com'
    },
    {
      id:2,
      name:'peter',
      age:42,
      email:'test1@test.com'
    },
    {
      id:3,
      name:'john',
      age:56,
      email:'test2@test.com'
    },
    {
      id:4,
      name:'clark',
      age:25,
      email:'test3@test.com'
    },
    {
      id:5,
      name:'sam',
      age:64,
      email:'test4@test.com'
    }
  ]

}
