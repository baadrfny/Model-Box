import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AiModel, Provider } from '../models/model.model';


//tells Angular that this service can be injected into other components or services and should be provided at the root level of the application.
@Injectable({ providedIn: 'root' })

export class ModelboxService {

    private readonly http = inject(HttpClient);
    private readonly baseUrl = 'http://localhost:3000';

    //Observable means recieving data asynchronously
  getModels(): Observable<AiModel[]> {
    return this.http.get<AiModel[]>(`${this.baseUrl}/models`);
  }

  getModelById(id: string): Observable<AiModel> {
    return this.http.get<AiModel>(`${this.baseUrl}/models/${id}`);
  }

  getProviders(): Observable<Provider[]> {
    return this.http.get<Provider[]>(`${this.baseUrl}/providers`);
  }
}