import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { User } from '../interfaces/user.interface';

@Injectable({ providedIn: 'root' })
export class LoginService {


  private readonly url = 'http://localhost:3000';
  private http = inject(HttpClient);
  private currentUser: User | null = null;

  constructor() {
    const user = localStorage.getItem('user');
    if (user) {
      this.currentUser = JSON.parse(user);
    }
  }

  get user(): User | null {
    return this.currentUser;
  }

  loginUser(email: string, password: string): Observable<User | null> {
    return this.http.get<User[]>(`${this.url}/users?email=${email}`)
      .pipe(
        map(users => users.length > 0 ? users[0] : null),
        map(user =>{

          if (!user) return null;

          if (user.password === password)  {
            this.currentUser = user;
            localStorage.setItem('user', JSON.stringify(user));
            return user;
          }


          return null;

        })
      )
  }

}
