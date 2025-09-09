import { AfterViewInit, Component, ElementRef, Input, OnChanges, OnDestroy, SimpleChanges, ViewChild } from '@angular/core';
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

@Component({
  selector: 'product-carousel',
  templateUrl: './product-carousel.component.html',
  styleUrls: ['./product-carousel.component.css']
})
export class ProductCarouselComponent implements AfterViewInit, OnChanges, OnDestroy {


  @Input() images: string[] = [];
  @ViewChild('swiperDiv') spiderDiv!: ElementRef;
  swiper: Swiper | null = null;


  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['images'] || changes['images'].firstChange) return;

    // Si ya existe, destruir y re-inicializar DESPUÉS de que Angular pinte los nuevos slides
    if (this.swiper) {
      this.swiper.destroy(true, true);
      this.swiper = null;
    }
    setTimeout(() => this.swiperInit(), 0);
  }

  ngAfterViewInit(): void {
    this.swiperInit();
  }

  swiperInit() {
    const element = this.spiderDiv.nativeElement;
    if (!element) return;

    this.swiper = new Swiper(element, {
      direction: 'horizontal',
      loop: true,

      modules: [
        Navigation, Pagination
      ],

      pagination: {
        el: '.swiper-pagination',
      },

      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },

      scrollbar: {
        el: '.swiper-scrollbar',
      },
    });
  }

  ngOnDestroy(): void {
    if (this.swiper) {
      this.swiper.destroy(true, true);
      this.swiper = null;
    }
  }

}
