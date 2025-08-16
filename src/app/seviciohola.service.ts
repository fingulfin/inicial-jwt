import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SevicioholaService {

  constructor() { }

  saludar():string{
    return "Hola servicio xx";
  }
}
