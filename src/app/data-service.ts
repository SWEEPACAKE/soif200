import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DataService {
 
  constructor(private monClientHttp: HttpClient) {}

  getJsonData() {
    return this.monClientHttp.get('http://exercice-api.loc/soif200.php', {
      headers: {'Authorization' : 'VBnAzKpOLlf5DZSNpNuXJmvg4' },
      responseType: 'text'
    });
  }

}
