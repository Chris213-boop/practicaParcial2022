import { Component } from '@angular/core';
import { Formula1Service } from '../../servicios/formula1';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formula1',
  imports: [FormsModule, CommonModule],
  templateUrl: './formula1.html',
  styleUrl: './formula1.css',
})
export class Formula1 {
  carreras: any = {};
  anio: number = 0;

  constructor(private formula1Service: Formula1Service){
  }


  obtenerF1(){
    console.log("Api llamada");
    this.formula1Service.getCarreras(this.anio).subscribe(
      (result:any) => {
        this.carreras = result;
      },
      (error: any) => {
        console.log(error);
      }
    )
  }


  obtenerSesiones(){
    
  }


}
