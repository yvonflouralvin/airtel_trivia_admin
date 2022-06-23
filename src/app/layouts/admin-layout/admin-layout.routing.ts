import { Routes } from '@angular/router';

import { DashboardComponent } from '../../pages/dashboard/dashboard.component';
import { UserComponent } from '../../pages/user/user.component';
import { TableComponent } from '../../pages/table/table.component';
import { TypographyComponent } from '../../pages/typography/typography.component';
import { IconsComponent } from '../../pages/icons/icons.component';
import { MapsComponent } from '../../pages/maps/maps.component';
import { NotificationsComponent } from '../../pages/notifications/notifications.component';
import { UpgradeComponent } from '../../pages/upgrade/upgrade.component';
import { ProductCatalogComponent } from 'app/pages/product-catalog/product-catalog.component';
import { OrdersComponent } from 'app/pages/orders/orders.component';
import { QueAnsComponent } from 'app/pages/que-ans/que-ans.component';
import { AddProductComponent } from 'app/pages/add-product/add-product.component';
import { ViewQuestionsComponent } from 'app/pages/view-questions/view-questions.component';
import { OrderDetailsComponent } from 'app/pages/order-details/order-details.component';
import { LocationsComponent } from 'app/pages/locations/locations.component';
import { UsersComponent } from 'app/pages/users/users.component';

export const AdminLayoutRoutes: Routes = [
    { path: 'dashboard',      component: DashboardComponent },
    { path: 'user',           component: UserComponent },
    { path: 'table',          component: TableComponent },
    { path: 'typography',     component: TypographyComponent },
    { path: 'icons',          component: IconsComponent },
    { path: 'maps',           component: MapsComponent },
    { path: 'notifications',  component: NotificationsComponent },
    { path: 'upgrade',        component: UpgradeComponent },
    { path: 'product-catalog', component: ProductCatalogComponent },
    { path: 'orders', component: OrdersComponent },
    { path: 'Q&A', component: QueAnsComponent },
    { path: 'add-product', component: AddProductComponent },
    { path: 'view-question', component: ViewQuestionsComponent },
    { path: 'order-detail', component: OrderDetailsComponent },
    { path: 'locations', component: LocationsComponent },
    { path: 'users', component: UsersComponent}
];
