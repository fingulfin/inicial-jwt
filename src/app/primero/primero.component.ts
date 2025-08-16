import { Component } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import {FormControl, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-primero',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './primero.component.html',
  styleUrl: './primero.component.css'
})
export class PrimeroComponent {

  name = new FormControl('');

  constructor(private http:HttpClient){}
  
  updateName() {
    this.name.setValue('Nancy');
  }

  postData() {
  const dataToSend = { username: 'juan', password: 'juan123' };
  this.http.post<any>('http://localhost:8080/api/auth/login', dataToSend).subscribe({
    next: (response) => {
      // Handle successful response
      console.log('POST request EXITOSO:', response);
       this.name.setValue('Muy bien');
    },
    error: (error: HttpErrorResponse) => {
      // Handle error
      console.log('POST request FALLIDO:', error);
      if (error.status === 401) {
        // Specific handling for 404 Not Found
        console.log('puto 401');
         this.name.setValue('puto 401');
      } else if (error.status === 500) {
        // Specific handling for 500 Internal Server Error
        console.log('Server error occurred.');
      }else if (error.status === 404) {
        // S
        console.log('RECURSO NO ENCONTRADO 404');
      }  
      else {
        // Generic error handling
        console.log('An unexpected error occurred:', error.message);
      }
    },
    complete: () => {
      // Optional: Logic to execute when the observable completes (after success or error)
      console.log('POST request completed.');
    }
  });
}
}
