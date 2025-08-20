import { Component, inject, signal } from "@angular/core";
import { ThemeService } from "../../../core/theme";

@Component({
  selector: "app-theme-toggle",
  imports: [],
  templateUrl: "./theme-toggle.html",
  styleUrl: "./theme-toggle.scss",
})
export class ThemeToggle {
  private readonly themeService = inject(ThemeService);

  theme = signal<"light" | "dark">(this.themeService.getTheme());

  getThemeIcon() {
    return this.theme() === "light" ? "🌞" : "🌙";
  }

  toggle() {
    this.themeService.toggleTheme();
    this.theme.set(this.themeService.getTheme());
  }
}
