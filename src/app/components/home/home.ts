import { Component } from '@angular/core';
import { Istore } from '../../models/istore';
@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  myStores:Istore;

  constructor() {
    this.myStores = {
      name: 'store1',
      imgUrl: 'https://fastly.picsum.photos/id/866/200/300.jpg?hmac=rcadCENKh4rD6MAp6V_ma-AyWv641M4iiOpe1RyFHeI',
      branches: ['shoag', 'cairo', 'Alexandria']
    }
  }
}
