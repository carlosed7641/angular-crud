import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../interfaces/user.interface';

@Injectable({providedIn: 'root'})
export class UserService {

  private readonly url = 'http://localhost:3000'
  private http = inject(HttpClient);
  users: User[] = [];

  constructor() {
    this.http.get<User[]>(`${this.url}/users`)
    .subscribe(users => {
      this.users = users;
    });
  }

  set setUsers(users: User[]) {
    this.users = users;
  }

  addUser(user: User) {
    return this.http.post<User>(`${this.url}/users`, user);
  }

  getuserById(id: string) {
    return this.http.get<User>(`${this.url}/users/${id}`);
  }

  updateUser(user: User) {
    return this.http.put<User>(`${this.url}/users/${user.id}`, user);
  }

  deleteUser(id: string) {
    return this.http.delete<User>(`${this.url}/users/${id}`);
  }

}
