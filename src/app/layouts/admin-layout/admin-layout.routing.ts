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
import { SchoolComponent } from 'app/pages/school/school.component';
import { ViewSchoolComponent } from 'app/pages/view-school/view-school.component';
import { UpdateSchoolComponent } from 'app/pages/update-school/update-school.component';
import { CategoryComponent } from 'app/pages/category/category.component';
import { ViewCategoryComponent } from 'app/pages/view-category/view-category.component';
import { CampaignComponent } from 'app/pages/campaign/campaign.component';
import { ViewCampaignComponent } from 'app/pages/view-campaign/view-campaign.component';
import { UpdateCampaignComponent } from 'app/pages/update-campaign/update-campaign.component';
import { QueCampaignComponent } from 'app/pages/que-campaign/que-campaign.component';
import { ViewQueCampaignComponent } from 'app/pages/view-que-campaign/view-que-campaign.component';
import { ClassComponent } from 'app/pages/class/class.component';
import { ViewClassComponent } from 'app/pages/view-class/view-class.component';
import { UpdateClassComponent } from 'app/pages/update-class/update-class.component';
import { UpdateCategoryComponent } from 'app/pages/update-category/update-category.component';
import { UpdateQueComponent } from 'app/pages/update-que/update-que.component';
import { UpdateQueCampaignComponent } from 'app/pages/update-que-campaign/update-que-campaign.component';
import { ProvinceComponent } from 'app/pages/province/province.component';
import { DistrictComponent } from 'app/pages/district/district.component';
import { CommuneComponent } from 'app/pages/commune/commune.component';
import { ViewProvinceComponent } from 'app/pages/view-province/view-province.component';
import { ViewDistrictComponent } from 'app/pages/view-district/view-district.component';
import { ViewCommuneComponent } from 'app/pages/view-commune/view-commune.component';
import { UpdateCommuneComponent } from 'app/pages/update-commune/update-commune.component';
import { UpdateProvinceComponent } from 'app/pages/update-province/update-province.component';
import { UpdateDistrictComponent } from 'app/pages/update-district/update-district.component';
import { BonusComponent } from 'app/pages/bonus/bonus.component';
import { OneQueCampaignComponent } from 'app/pages/one-que-campaign/one-que-campaign.component';
import { PreviewCampaignComponent } from 'app/pages/preview-campaign/preview-campaign.component';
import { TeacherCategoryComponent } from 'app/pages/teacher-category/teacher-category.component';
import { ViewTeacherCategoryComponent } from 'app/pages/view-teacher-category/view-teacher-category.component';
import { UpdateTeacherCategoryComponent } from 'app/pages/update-teacher-category/update-teacher-category.component';
import { ViewUserDetailsComponent } from 'app/pages/view-user-details/view-user-details.component';
import { ReportBySchoolComponent } from 'app/pages/report-by-school/report-by-school.component';

export const AdminLayoutRoutes: Routes = [
    { path: 'dashboard',      component: DashboardComponent },
    { path: 'user',           component: UserComponent },
    { path: 'table',          component: TableComponent },
    { path: 'typography',     component: TypographyComponent },
    { path: 'icons',          component: IconsComponent },
    { path: 'maps',           component: MapsComponent },
    { path: 'notifications',  component: NotificationsComponent },
    { path: 'upgrade',        component: UpgradeComponent },
    { path: 'view-poll-question/:id', component: ProductCatalogComponent },
    { path: 'orders', component: OrdersComponent },
    { path: 'add-que', component: QueAnsComponent },
    { path: 'add-product', component: AddProductComponent },
    { path: 'view-question', component: ViewQuestionsComponent },
    { path: 'order-detail', component: OrderDetailsComponent },
    { path: 'locations', component: LocationsComponent },
    { path: 'users', component: UsersComponent},
    { path: 'add-school', component: SchoolComponent },
    { path: 'view-school', component: ViewSchoolComponent },
    { path: 'update-school/:id', component: UpdateSchoolComponent },
    { path: 'add-category', component: CategoryComponent },
    { path: 'view-category', component: ViewCategoryComponent },
    { path: 'add-campaign', component: CampaignComponent },
    { path: 'view-campaign', component: ViewCampaignComponent },
    { path: 'update-campaign', component: UpdateCampaignComponent },
    { path: 'add-que-campaign', component: QueCampaignComponent },
    { path: 'view-que-campaign', component:ViewQueCampaignComponent },
    { path: 'add-class', component:ClassComponent },
    { path: 'view-class', component:ViewClassComponent },
    { path: 'update-class', component:UpdateClassComponent },
    { path: 'update-category/:id', component:UpdateCategoryComponent },
    { path: 'update-campaign/:id', component:UpdateCampaignComponent },
    { path: 'update-que/:id', component:UpdateQueComponent },
    { path: 'update-que-campaign/:id', component:UpdateQueCampaignComponent },
    { path: 'update-class/:id', component:UpdateClassComponent },
    { path: 'add-province', component:ProvinceComponent },
    { path: 'view-province', component:ViewProvinceComponent },
    { path: 'update-province/:id', component:UpdateProvinceComponent },
    { path: 'add-district', component:DistrictComponent },
    { path: 'view-district', component:ViewDistrictComponent },
    { path: 'update-district/:id', component:UpdateDistrictComponent },
    { path: 'add-commune', component:CommuneComponent },
    { path: 'view-commune', component:ViewCommuneComponent },
    { path: 'update-commune/:id', component:UpdateCommuneComponent },
    { path: 'bonus-mellous/:id', component:BonusComponent },
    { path: 'campaign-que-add/:id', component:OneQueCampaignComponent },
    { path: 'preview-campaign/:id', component:PreviewCampaignComponent },
    { path: 'add-teacher-category', component:TeacherCategoryComponent },
    { path: 'view-teacher-category', component:ViewTeacherCategoryComponent },
    { path: 'update-teacher-category/:id', component:UpdateTeacherCategoryComponent },
    { path: 'view-user-details/:participant_phone', component: ViewUserDetailsComponent},
    { path: 'report-by-school', component: ReportBySchoolComponent},
];
