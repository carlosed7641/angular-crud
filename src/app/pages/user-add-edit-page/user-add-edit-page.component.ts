import { Component, inject, OnInit } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../../interfaces/user.interface';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-user-add-edit-page',
  standalone: true,
  imports: [HeaderComponent, ReactiveFormsModule],
  templateUrl: './user-add-edit-page.component.html',
  styleUrl: './user-add-edit-page.component.less'
})
export class UserAddEditPageComponent implements OnInit {

  private router: Router = inject(Router);
  private activedRoute: ActivatedRoute = inject(ActivatedRoute);
  private fb: FormBuilder = inject(FormBuilder);
  private userService: UserService = inject(UserService);

  public editMode: boolean = false;
  public completedUserEdit!: User;

  public userForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    age: [18, [Validators.required, Validators.min(18)]],
    job: ['', [Validators.required, Validators.minLength(2)]]
  });


  ngOnInit(): void {
    if (!this.router.url.includes('edit')) return;

    this.editMode = true;

    this.activedRoute.params
      .pipe(
        switchMap(({ id }) => this.userService.getuserById(id)),
      ).subscribe(user => {
        if (!user) {
          this.router.navigate(['/']);
        }
        this.userForm.reset(user);
        this.completedUserEdit = user;
      });
  }

  onSubmit(): void {
    if (this.userForm.valid) {

      const user = {
        name: this.userForm.value.name!,
        email: this.userForm.value.email!,
        age: this.userForm.value.age!,
        job: this.userForm.value.job!
      }

      if (this.editMode) {

        this.activedRoute.params
          .pipe(
            switchMap(({ id }) => this.userService.updateUser({ id, password: this.completedUserEdit.password, ...user })),
          ).subscribe(user => {
            this.userService.setUsers = this.userService.users.map(u => u.id === user.id ? user : u);
            this.router.navigate(['/']);
          });

        return;
      }

      const userComplete: User = {
        id: Math.random().toString(36).substring(2),
        password: '123456',
        ...user
      };

      this.userService.addUser(userComplete)
        .subscribe(user => {
          this.userService.setUsers = [...this.userService.users, user];
          this.router.navigate(['/']);
        });
    }
  }

}
