import { Routes } from '@angular/router';
import { AuthGuard } from 'app/_helpers';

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
import { ReportByQuestionComponent } from 'app/pages/report-by-question/report-by-question.component';
import { Component } from '@angular/core';
import { UpdateUserComponent } from 'app/update-user/update-user.component';
import { BonusOptinUsersComponent } from 'app/pages/bonus-optin-users/bonus-optin-users.component';
import { UserDxComponent } from 'app/pages/user-dx/user-dx.component';
import { Role,User } from 'app/_models';
import { ActiveUsersComponent } from 'app/pages/active-users/active-users.component';
import { InactiveUsersComponent } from 'app/pages/inactive-users/inactive-users.component';
import { SpecialCampaignComponent } from 'app/pages/special-campaign/special-campaign.component';
import { AddSpecialQuestionComponent } from 'app/pages/special-camp-question/add-special-question/add-special-question.component';
import { ViewSpecialQuestionComponent } from 'app/pages/special-camp-question/view-special-question/view-special-question.component';
import { UpdateSpecialQuestionComponent } from 'app/pages/special-camp-question/update-special-question/update-special-question.component'

export const AdminLayoutRoutes: Routes = [
    { path: 'dashboard',      component: DashboardComponent, canActivate: [AuthGuard],data: { role: ['school'] } },
    { path: 'user',           component: UserComponent, canActivate: [AuthGuard] },
    { path: 'table',          component: TableComponent, canActivate: [AuthGuard] },
    { path: 'typography',     component: TypographyComponent },
    { path: 'icons',          component: IconsComponent },
    { path: 'maps',           component: MapsComponent },
    { path: 'notifications',  component: NotificationsComponent },
    { path: 'upgrade',        component: UpgradeComponent },
    { path: 'view-poll-question/:id', component: ProductCatalogComponent, canActivate: [AuthGuard] },
    { path: 'orders', component: OrdersComponent },
    { path: 'add-que', component: QueAnsComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'add-product', component: AddProductComponent },
    { path: 'view-question', component: ViewQuestionsComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'order-detail', component: OrderDetailsComponent },
    { path: 'locations', component: LocationsComponent },
    { path: 'users', component: UsersComponent, canActivate: [AuthGuard]},
    { path: 'add-school', component: SchoolComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'view-school', component: ViewSchoolComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'update-school/:id', component: UpdateSchoolComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'add-category', component: CategoryComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'view-category', component: ViewCategoryComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'add-campaign', component: CampaignComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'view-campaign', component: ViewCampaignComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'update-campaign', component: UpdateCampaignComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'add-que-campaign', component: QueCampaignComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'view-que-campaign', component:ViewQueCampaignComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'add-class', component:ClassComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'view-class', component:ViewClassComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'update-class', component:UpdateClassComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'update-category/:id', component:UpdateCategoryComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'update-campaign/:id', component:UpdateCampaignComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'update-que/:id', component:UpdateQueComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'update-que-campaign/:id', component:UpdateQueCampaignComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'update-class/:id', component:UpdateClassComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'add-province', component:ProvinceComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'view-province', component:ViewProvinceComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'update-province/:id', component:UpdateProvinceComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'add-district', component:DistrictComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'view-district', component:ViewDistrictComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'update-district/:id', component:UpdateDistrictComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'add-commune', component:CommuneComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'view-commune', component:ViewCommuneComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'update-commune/:id', component:UpdateCommuneComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'bonus-mellous/:id', component:BonusComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'campaign-que-add/:id', component:OneQueCampaignComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'preview-campaign/:id', component:PreviewCampaignComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'add-teacher-category', component:TeacherCategoryComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'view-teacher-category', component:ViewTeacherCategoryComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'update-teacher-category/:id', component:UpdateTeacherCategoryComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'view-user-details/:participant_phone', component: ViewUserDetailsComponent, canActivate: [AuthGuard]},
    { path: 'report-by-question/:camp_id/:ques_id/:counter', component: ReportByQuestionComponent, canActivate: [AuthGuard],data: { role: ['admin'] }},
    { path: 'update-user/:id', component:UpdateUserComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'bonus-optin-users/:id', component:BonusOptinUsersComponent, canActivate: [AuthGuard],data: { role: ['admin'] } },
    { path: 'user-dx', component:UserDxComponent },
    { path: 'active-users', component:ActiveUsersComponent,canActivate: [AuthGuard] },
    { path: 'inactive-users',component:InactiveUsersComponent,canActivate: [AuthGuard] },
    { path: 'special-camp-users', component:SpecialCampaignComponent,canActivate: [AuthGuard],data: { role: ['admin'] }},
    { path: 'add-special-quest', component:AddSpecialQuestionComponent,canActivate: [AuthGuard],data: { role: ['admin'] }},
    { path: 'view-special-quest', component:ViewSpecialQuestionComponent,canActivate: [AuthGuard],data: { role: ['admin'] }},
    { path: 'update-special-quest/:id', component:UpdateSpecialQuestionComponent,canActivate: [AuthGuard],data: { role: ['admin'] }}
];
