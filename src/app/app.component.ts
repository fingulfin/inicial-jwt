import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { HttpClientModule } from '@angular/common/http';
import { SevicioholaService } from './seviciohola.service';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet,MatInputModule, MatButtonModule,HttpClientModule, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
   providers:  [ SevicioholaService]

  
})
export class AppComponent {
  title = 'intro-jwt';
   userTokensito:any;
    respuesta:any;


  constructor(private http:HttpClient, private servicioHola:SevicioholaService){

  }

 ngOnInit(){
        console.log("Perrito  "+this.servicioHola.saludar());
  
        //se EJCUTA EN SEGUNDO LUGAR YA QUE SE INIZALIZAN LAS COMPONENTES VISUALES, EL CONSTRUCTOR ES EJECUTADO PRIMERO
       this.http.post<any>('http://localhost:8080/api/auth/login',
        {
     "username":"juan",
     "password":"juan123"
        }   
        ).subscribe(datos=>{
            this.userTokensito=datos.accessToken;
            this.ejecutar();
            console.log("EL tokensito eeeeeeeeeeees   "+this.userTokensito)
        });

      
        
    }
    ejecutar(){
          console.log("RATA "+this.userTokensito);
    }

    conectarse(){
            console.log("MIjangos")

           let headersa = new HttpHeaders().set('Authorization', `Bearer ${this.userTokensito}`);
      
        this.http.get<any>('http://localhost:8080/api/malo/admin', { headers:headersa })
            .subscribe(data =>{
                this.respuesta= data
                console.log("Respuesta"+this.respuesta.name);
            } );
    }


}
