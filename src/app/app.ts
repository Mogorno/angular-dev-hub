import { Component, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { UserCard } from "./components/user-card/user-card";
import { Users } from "./components/users/users";
import { ThemeToggle } from "./shared/components/theme-toggle/theme-toggle";
import { ProfileCard } from "./shared/components/profile-card/profile-card";
@Component({
  selector: "app-root",
  imports: [ThemeToggle, ProfileCard],
  templateUrl: "./app.html",
  styleUrl: "./app.scss",
})
export class App {
  protected description = "Learn Angular";
  protected readonly title = signal("learn-angular");
}
