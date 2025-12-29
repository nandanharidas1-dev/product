import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Product } from './product/product';
import { Component } from '@angular/compiler';
import { SingleviewList } from './singleview-list/singleview-list';

export const routes: Routes = [
    {path:"",component:Home},{path:"product",component:Product},
    {path:'singleview-list/:titileid',component:SingleviewList}
];
