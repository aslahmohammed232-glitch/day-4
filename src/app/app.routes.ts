import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { Product } from './product/product';
import { Items } from './items/items';

export const routes: Routes = [

    {path:"", component:Home  },
    {path:"product", component:Product},
      {path:"item", component: Items},
    {path:"contact",component:Contact}
];



