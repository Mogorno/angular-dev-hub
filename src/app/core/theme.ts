import { Injectable } from "@angular/core";

type Theme = "light" | "dark";

@Injectable({
  providedIn: "root",
})
export class ThemeService {
  private currentTheme: Theme = "light";
  private readonly defaultTheme: Theme = "light";

  constructor() {
    const savedTheme = this.getLocalStorageTheme();
    if (savedTheme) {
      this.currentTheme = savedTheme;
      this.applyTheme(savedTheme);
    } else {
      const systemTheme = this.getSystemTheme();
      this.setTheme(systemTheme ?? this.defaultTheme);
    }
  }

  toggleTheme() {
    this.setTheme(this.currentTheme === "light" ? "dark" : "light");
  }

  setTheme(theme: Theme) {
    this.currentTheme = theme;
    this.setLocalStorageTheme(theme);
    this.applyTheme(theme);
  }

  private getLocalStorageTheme() {
    return localStorage.getItem("theme") as Theme | null;
  }

  private setLocalStorageTheme(theme: Theme) {
    localStorage.setItem("theme", theme);
  }

  private applyTheme(theme: Theme) {
    document.documentElement.setAttribute("data-theme", theme);
  }

  private getSystemTheme(): Theme | null {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light";
    }
    return null;
  }

  getTheme() {
    return this.currentTheme;
  }
}
