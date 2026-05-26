import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class Formula1Service {
  constructor(private http: HttpClient){
  }


  getCarreras(anio: number):Observable<any>{
    let httpOptions= {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'f1-live-motorsport-data.p.rapidapi.com',
        'x-rapidapi-key': '47e5212369mshafb33703c89998fp19464djsnbe3d81362341'
      })
    }
    return this.http.get(`https://f1-live-motorsport-data.p.rapidapi.com/races/${anio}`, httpOptions)
  }

  getSesiones(anio: number):Observable<any>{
    let httpOptions= {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'f1-live-motorsport-data.p.rapidapi.com',
        'x-rapidapi-key': '47e5212369mshafb33703c89998fp19464djsnbe3d81362341'
      })
    }
    return this.http.get(`https://f1-live-motorsport-data.p.rapidapi.com/races/${anio}`, httpOptions)
  }
}
