import { Component, inject, Input } from '@angular/core';
import { User } from '../../interfaces/user.interface';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { LoginService } from '../../services/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.less'
})
export class UserListComponent {

  private userService = inject(UserService);
  private loginService = inject(LoginService);
  private router = inject(Router);

  @Input({required: true})
  order!: string;

  get users() {

    const allUsers =  this.userService.users;

    switch (this.order) {
      case 'Nombre':
        return allUsers.sort((a, b) => a.name.localeCompare(b.name));
      case 'Correo':
        return allUsers.sort((a, b) => a.email.localeCompare(b.email));
      case 'Edad mayor a menor':
        return allUsers.sort((a, b) => b.age - a.age);
      case 'Edad menor a mayor':
        return allUsers.sort((a, b) => a.age - b.age);
      default:
        return allUsers;
    }
  }

  get loggedUser() {
    return this.loginService.user;
  }

  editUser(id: string) {
    this.router.navigate(['user', 'edit', id]);
  }

  deleteUser(id: string) {

    const confirmDelete = confirm('Are you sure you want to delete this user?');

    if (!confirmDelete) return;

    this.userService.deleteUser(id)
    .subscribe(() => {
      const user = this.users.filter(user => user.id !== id);
      this.userService.setUsers = user;
    });
  }
}
