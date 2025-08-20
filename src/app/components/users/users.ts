import { Component, effect, inject, OnInit } from "@angular/core";
import { User, UserService } from "../../services/user";
import { AsyncPipe } from "@angular/common";
import { Observable } from "rxjs";

@Component({
  selector: "app-users",
  imports: [AsyncPipe],
  templateUrl: "./users.html",
  styleUrl: "./users.scss",
  standalone: true,
})
export class Users {
  private readonly userService = inject(UserService);
  users$!: Observable<User[]>;

  constructor() {
    effect(() => {
      this.users$ = this.userService.getUsers();
    });
  }
}
