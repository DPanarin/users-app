import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

import {User} from '../models/user.interface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly apiBaseUrl = 'https://jsonplaceholder.typicode.com/users';
  private http = inject(HttpClient);

  getList(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiBaseUrl}`);
  }

  getUserDetails(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiBaseUrl}/${id}`);
  }

  addUser(user: User): Observable<User> {
    return this.http.post<User>(`${this.apiBaseUrl}`, user);
  }

  deleteUser(user: User): Observable<User> {
    return this.http.delete<User>(`${this.apiBaseUrl}/${user.id}`);
  }

  updateUser(user: User): Observable<User> {
    return this.http.put<User>(`${this.apiBaseUrl}/${user.id}`, user);
  }

}
