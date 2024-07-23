import { Component, inject, OnInit } from '@angular/core';
import { LoginService } from '../../services/login.service';
import { HeaderComponent } from '../../components/header/header.component';
import { UserService } from '../../services/user.service';
import { User } from '../../interfaces/user.interface';
import { UserListComponent } from '../../components/user-list/user-list.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [HeaderComponent, UserListComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.less'
})
export class HomePageComponent {

  private loginService: LoginService = inject(LoginService);
  private userService: UserService = inject(UserService);

  public orderOptions = ['Default', 'Nombre', 'Edad mayor a menor', 'Edad menor a mayor'];
  public selectedOrder = 'Default';

  constructor() {
    const order = localStorage.getItem('order');
    if (order) {
      this.selectedOrder = order;
    }
  }

  get users() {
    return this.userService.users;
  }

  get user() {
    return this.loginService.user;
  }

  changeOrder(order: string) {
    this.selectedOrder = order;
    localStorage.setItem('order', order);
  }
}
