import { Routes } from '@angular/router';
import { Header } from './component/header/header';
import { Home } from './component/home/home';
import { Footer } from './component/footer/footer';
import { About } from './component/about/about';
import { Industries } from './component/industries/industries';
import { Projects } from './component/projects/projects';
import { Contact } from './component/contact/contact';
import { Services } from './component/services/services';
import { Products } from './component/products/products';

export const routes: Routes = [
  { path: '', component: Home },
  { path: '', redirectTo: '', pathMatch: 'full' },
  { path: 'header', component: Header },
  { path: 'footer', component: Footer },
  { path: 'about', component: About },
  { path: 'industries', component: Industries },
  { path: 'projects', component: Projects },
  { path: 'contact', component: Contact },
  { path: 'services', component: Services },

  //products
  { path: 'products', component: Products },
];
