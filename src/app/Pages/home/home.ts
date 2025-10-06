import { Component, signal } from '@angular/core';
import { Header } from "../../Components/header/header";

@Component({
  selector: 'app-home',
  imports: [Header],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  produtos = signal([
    {
      nome: "É ASSIM QUE ACABA",
      preco: 27.8,
      img: "https://image.isu.pub/210928114001-45ce953159dcb5f05e022f9e50549015/jpg/page_1_thumb_large.jpg"
    },
    {
      nome: "HARRY POTTER",
      preco: 30,
      img: "https://m.media-amazon.com/images/I/81ibfYk4qmL.jpg"
    },
    {
      nome: "O meu pé de Laranja Lima",
      preco: 22.2,
      img: "https://imgv2-2-f.scribdassets.com/img/word_document/464472792/original/fe880af437/1?v=1"
    },
        {
      nome: "A CULPA É DAS ESTRELAS",
      preco: 34.9,
      img: "https://m.media-amazon.com/images/I/41yToN1cOML._SY445_SX342_ML2_.jpg"
    },
    {
      nome: "DIÁRIO DE UM BANANA",
      preco: 48.9,
      img: "https://m.media-amazon.com/images/I/41XZpFdwsLL._SY445_SX342_ML2_.jpg"
    },
    {
      nome: "CORALINE",
      preco: 44.51,
      img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTcpQpMuEGFr3xns6DRBhCZF7cHNCEyMukjG9UyjMMOmlQo9ruWdYKT-3mup2mV7Kcrbegxf6Fz3kFbA5oEYPZhLQztO6W4NofoLbhJCtaz&usqp=CAc"
    },
  ])
}
