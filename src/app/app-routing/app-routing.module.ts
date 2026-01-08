import { NgModule } from '@angular/core';
import { Route, RouterModule, Routes } from '@angular/router';
import { UsersDashboardComponent } from '../shared/components/users-dashboard/users-dashboard.component';
import { ProductsDashboardComponent } from '../shared/components/products-dashboard/products-dashboard.component';
import { FairsDashboardComponent } from '../shared/components/fairs-dashboard/fairs-dashboard.component';
import { PageNotFoundComponent } from '../shared/components/page-not-found/page-not-found.component';
import { HomeDashboardComponent } from '../shared/components/home-dashboard/home-dashboard.component';
import { UserCardComponent } from '../shared/components/users-dashboard/user-card/user-card.component';
import { UserFormComponent } from '../shared/components/users-dashboard/user-form/user-form.component';
import { FairCardComponent } from '../shared/components/fairs-dashboard/fair-card/fair-card.component';


const appRoutes: Routes = [

    {
    path:"home",
    component:HomeDashboardComponent
  },

  {
    path: '',
    redirectTo:'home',
    pathMatch:'full'
  },

  {
    path: 'users',
    component: UsersDashboardComponent,
      children:[
          {
          path:"add",
          component:UserFormComponent
        },
        {
          path:':id/edit',
          component:UserFormComponent
        },
         {
          path:':id',
          component:UserCardComponent
        }
      
      ]
  },
  {
    path: 'products',
    component: ProductsDashboardComponent
  },
  {
    path: 'fairs',
    component: FairsDashboardComponent,
    children:[
      {
        path:':id',
        component:FairCardComponent
      }
    ]
  },
  {
    path: 'page-not-found',
    component: PageNotFoundComponent
  },
  // {
  //   path: '**',
  //   redirectTo: 'page-not-found',
  // }

]


@NgModule({
  declarations: [],
  imports: [RouterModule.forRoot(appRoutes)
  ],
  exports: []
})
export class AppRoutingModule { }
