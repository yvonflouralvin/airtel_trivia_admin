import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ToastrModule } from "ngx-toastr";
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

import { SidebarModule } from './sidebar/sidebar.module';
import { FooterModule } from './shared/footer/footer.module';
import { NavbarModule} from './shared/navbar/navbar.module';
import { FixedPluginModule} from './shared/fixedplugin/fixedplugin.module';

import { AppComponent } from './app.component';
import { AppRoutes } from './app.routing';

import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { ProductCatalogComponent } from './pages/product-catalog/product-catalog.component';
import { OrdersComponent } from './pages/orders/orders.component';
import { QComponent } from './pages/q/q.component';
import { QueAnsComponent } from './pages/que-ans/que-ans.component';
import { LoginComponent } from './pages/login/login.component';
import { AddProductComponent } from './pages/add-product/add-product.component';
import { ViewQuestionsComponent } from './pages/view-questions/view-questions.component';
import { OrderDetailsComponent } from './pages/order-details/order-details.component';
import { LocationsComponent } from './pages/locations/locations.component';
import { UsersComponent } from './pages/users/users.component';


@NgModule({
  declarations: [
    AppComponent,
    AdminLayoutComponent,
    ProductCatalogComponent,
    OrdersComponent,
    QComponent,
    QueAnsComponent,
    LoginComponent,
    AddProductComponent,
    ViewQuestionsComponent,
    OrderDetailsComponent,
    LocationsComponent,
    UsersComponent,
  ],
  imports: [
    BrowserAnimationsModule,
    RouterModule.forRoot(AppRoutes,{
      useHash: true
    }),
    SidebarModule,
    NavbarModule,
    ToastrModule.forRoot(),
    FooterModule,
    FixedPluginModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
