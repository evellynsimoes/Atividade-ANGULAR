import { Component, inject, Inject } from '@angular/core';
import { Router } from '@angular/router';
import { Home } from '../home/home';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})

export class Login {
  rota = inject(Router)

  logar(){
    this.rota.navigate([""])
    console.log("Logou")
  }
}
