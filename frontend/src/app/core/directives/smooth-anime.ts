

import {
  Directive,
  ElementRef,
  inject,
  AfterViewInit,
  OnDestroy,
  Input,
  Renderer2
} from '@angular/core';
@Directive({
  selector: '[appSmoothAnime]',
})


export class SmoothAnime implements AfterViewInit, OnDestroy {

  private elementRef = inject(ElementRef);
  private renderer = inject(Renderer2);

  @Input() animationDelay = 0;
  @Input() animationDuration = 800;

  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {

    const element = this.elementRef.nativeElement;

    this.renderer.addClass(element, 'scroll-reveal');

    this.renderer.setStyle(
      element,
      '--reveal-delay',
      `${this.animationDelay}ms`
    );

    this.renderer.setStyle(
      element,
      '--reveal-duration',
      `${this.animationDuration}ms`
    );

    this.observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            this.renderer.addClass(
              element,
              'revealed'
            );

            this.observer?.unobserve(element);

          }

        });

      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}


