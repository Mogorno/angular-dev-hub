import { Component, Input } from "@angular/core";

@Component({
  selector: "app-image",
  imports: [],
  templateUrl: "./image.html",
  styleUrl: "./image.scss",
  standalone: true,
})
export class Image {
  @Input() src!: string;
  @Input() set props(value: Partial<HTMLImageElement>) {
    this.entries = Object.entries(value).map(([key, value]) => ({
      key,
      value,
    }));
  }

  entries: { key: string; value: any }[] = [];

  get fullSrc() {
    return `http://example.com/${this.src}`;
  }
}
