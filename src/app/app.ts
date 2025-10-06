import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './Components/header/header';
import { Calculadora } from './Services/Calculadora/calculadora';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('aula1');
  nome = signal("Evellyn")
  nomeEmCapsLock = computed(() => this.nome().toUpperCase())
  url = "https://i.pinimg.com/474x/f5/7c/4c/f57c4c0724668fa16a842fee369433ab.jpg"
  mostrarOi = false
  todos = ["Acordar", "Tomar Café", "Sair"]
  calculadoraService = inject(Calculadora)

  constructor(){
    this.nome.set("João");

    this.nome.update((nomeAnterior) => "Mr." + nomeAnterior);

    console.log(this.calculadoraService.add(5, 8))
  }

  dizerOi(){
    this.mostrarOi = !this.mostrarOi
  }
}
