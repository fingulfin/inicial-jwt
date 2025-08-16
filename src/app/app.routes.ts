import { Routes } from '@angular/router';
import { PrimeroComponent } from './primero/primero.component';
import { SegundoComponent } from './segundo/segundo.component';
import { TerceroComponent } from './tercero/tercero.component';

export const routes: Routes = [
    {path:'primero',component:PrimeroComponent},
    {path:'segundo', component:SegundoComponent},
    {path:'tercer-link', component:TerceroComponent}
  
];
