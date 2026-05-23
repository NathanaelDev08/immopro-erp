import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { BiensComponent } from './pages/biens/biens.component';
import { ContactsComponent } from './pages/contacts/contacts.component';
import { VisitesComponent } from './pages/visites/visites.component';
import { CarteComponent } from './pages/carte/carte.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'biens', component: BiensComponent },
      { path: 'contacts', component: ContactsComponent },
      { path: 'visites', component: VisitesComponent },
      { path: 'carte', component: CarteComponent },
      { path: 'mandats', component: BiensComponent },
      { path: 'locations', component: BiensComponent },
      { path: 'quittances', component: BiensComponent },
      { path: 'comptabilite', component: BiensComponent },
      { path: 'parametres', component: BiensComponent }
    ]
  }
];
