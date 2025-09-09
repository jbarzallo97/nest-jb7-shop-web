import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.css']
})
export class PaginationComponent {

  @Input() currentPage: number = 1;
  @Input() pages: number = 0;

  getPagesList(): number[] {
    return Array.from({ length: this.pages }, (_, i) => i + 1);
  }

  setActivePage(page: number): void {
    this.currentPage = page;
  }

  isActive(page: number): boolean {
    return this.currentPage === page;
  }

}
