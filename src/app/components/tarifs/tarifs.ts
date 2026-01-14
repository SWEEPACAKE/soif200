import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tarifs',
  imports: [],
  templateUrl: './tarifs.html',
  styleUrl: './tarifs.scss',
})
export class Tarifs {

  @Input()  tarifs: any = [];

}
