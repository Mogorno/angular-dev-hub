import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";

export enum UserRole {
  Admin = "ADMIN",
  User = "USER",
}

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  imageUrl?: string;
  role: UserRole;
}

@Component({
  selector: "app-user-card",
  imports: [FormsModule],
  templateUrl: "./user-card.html",
  styleUrl: "./user-card.scss",
})
export class UserCard {
  public ROLES = Object.values(UserRole);

  public user: User = {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    age: 30,
    role: UserRole.User,
  };

  public get isAdmin(): boolean {
    return this.user.role === UserRole.Admin;
  }

  public sayHello(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    target.style.backgroundColor = "red";
    setTimeout(() => {
      target.style.backgroundColor = "";
    }, 3000);

    return alert(`Hello ${this.user.name}!`);
  }

  public changeUserName(event: Event): void {
    const target = event.target as HTMLInputElement;
    console.log(target.value);
    this.user.name = target.value;
  }

  public clearInputByName<K extends StringKeysOnly<User> & string>(
    key: K,
  ): void {
    this.user[key] = "";
  }
}
type StringKeysOnly<T> = {
  [K in keyof T]: T[K] extends string
    ? string extends T[K]
      ? K
      : never
    : never;
}[keyof T];
