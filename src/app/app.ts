import { Component, signal } from '@angular/core';
import { MainLayout } from './layout/main-layout/main-layout';
import { HeroCarousel } from './pages/home/components/hero-carousel/hero-carousel';
import { Brands } from './pages/home/components/brands/brands';
import { ContentSection } from './pages/home/components/content-section/content-section';
import { WidgetReviews } from './shared/ui/widget-reviews/widget-reviews';
import { FooterLayout } from './layout/footer-layout/footer-layout';

@Component({
  imports: [MainLayout, HeroCarousel, Brands, ContentSection, WidgetReviews, FooterLayout],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ser-digital-spa');
}
