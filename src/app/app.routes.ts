import { Routes } from '@angular/router';
import { HeroDetailPage } from './pages/hero-detail-page/hero-detail-page.component';

export const routes: Routes = [{ path: ':id', component: HeroDetailPage }];
