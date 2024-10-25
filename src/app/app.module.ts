import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ToastrModule } from "ngx-toastr";
import {LoaderInterceptor} from './services/loader.interceptor';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { BasicAuthInterceptor, ErrorInterceptor } from "./_helpers";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import {MatDialogModule} from '@angular/material/dialog';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatInputModule} from '@angular/material/input';
import {MatNativeDateModule} from '@angular/material/core';
import {MatRadioModule} from '@angular/material/radio';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
//import { NgCircleProgressModule } from 'ng-circle-progress-day-countdown';
import {NgxPaginationModule} from 'ngx-pagination';
//import { NgxLoaderModule } from '@tusharghoshbd/ngx-loader';

import { SidebarModule } from './sidebar/sidebar.module';
import { FooterModule } from './shared/footer/footer.module';
import { NavbarModule} from './shared/navbar/navbar.module';
import { FixedPluginModule} from './shared/fixedplugin/fixedplugin.module';
//import { NotifierModule } from 'angular-notifier';
import {MatListModule} from '@angular/material/list';
import {  MatTableModule } from '@angular/material/table';
import {  MatPaginatorModule } from '@angular/material/paginator';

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
import { SchoolComponent } from './pages/school/school.component';
import { ViewSchoolComponent } from './pages/view-school/view-school.component';
import { UpdateSchoolComponent } from './pages/update-school/update-school.component';
import { CategoryComponent } from './pages/category/category.component';
import { ViewCategoryComponent } from './pages/view-category/view-category.component';
import { UpdateCategoryComponent } from './pages/update-category/update-category.component';
import { CampaignComponent } from './pages/campaign/campaign.component';
import { ViewCampaignComponent } from './pages/view-campaign/view-campaign.component';
import { UpdateCampaignComponent } from './pages/update-campaign/update-campaign.component';
import { QueCampaignComponent } from './pages/que-campaign/que-campaign.component';
import { ViewQueCampaignComponent } from './pages/view-que-campaign/view-que-campaign.component';
import { UpdateQueCampaignComponent } from './pages/update-que-campaign/update-que-campaign.component';
import { ClassComponent } from './pages/class/class.component';
import { ViewClassComponent } from './pages/view-class/view-class.component';
import { UpdateClassComponent } from './pages/update-class/update-class.component';
import { DialogComponent } from './pages/dialog/dialog.component';
import { UpdateQueComponent } from './pages/update-que/update-que.component';
import { Dropdown } from "bootstrap";
import { ProvinceComponent } from './pages/province/province.component';
import { DistrictComponent } from './pages/district/district.component';
import { CommuneComponent } from './pages/commune/commune.component';
import { ViewProvinceComponent } from './pages/view-province/view-province.component';
import { ViewDistrictComponent } from './pages/view-district/view-district.component';
import { ViewCommuneComponent } from './pages/view-commune/view-commune.component';
import { UpdateCommuneComponent } from './pages/update-commune/update-commune.component';
import { UpdateProvinceComponent } from './pages/update-province/update-province.component';
import { UpdateDistrictComponent } from './pages/update-district/update-district.component';
import { BonusComponent } from './pages/bonus/bonus.component';
import { OneQueCampaignComponent } from "./pages/one-que-campaign/one-que-campaign.component";
import { LoadingComponent } from "./loading";
import { PreviewCampaignComponent } from './pages/preview-campaign/preview-campaign.component';
import { TeacherCategoryComponent } from './pages/teacher-category/teacher-category.component';
import { ViewTeacherCategoryComponent } from './pages/view-teacher-category/view-teacher-category.component';
import { UpdateTeacherCategoryComponent } from './pages/update-teacher-category/update-teacher-category.component';
import { environment } from 'environments/environment';
import { SocketService } from "./services/socket.service";
import { SocketIoModule, SocketIoConfig } from 'ngx-socket-io';
import { ViewUserDetailsComponent } from './pages/view-user-details/view-user-details.component';
import { ReportByQuestionComponent } from './pages/report-by-question/report-by-question.component';
import { RegisterComponent } from './pages/register/register.component';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { OnlyNumberDirective } from "./only-number.directive";
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { UpdateUserComponent } from './update-user/update-user.component';
import { BonusOptinUsersComponent } from './pages/bonus-optin-users/bonus-optin-users.component';
// import { DxButtonModule,DxDataGridModule, DxTemplateModule,DxToolbarModule } from 'devextreme-angular';
import { UserDxComponent } from './pages/user-dx/user-dx.component';
import { ActiveUsersComponent } from './pages/active-users/active-users.component';
import { InactiveUsersComponent } from './pages/inactive-users/inactive-users.component';
import { SpecialCampaignComponent } from './pages/special-campaign/special-campaign.component';
import { DatePipe } from '@angular/common';
import { AddSpecialQuestionComponent } from './pages/special-camp-question/add-special-question/add-special-question.component';
import { ViewSpecialQuestionComponent } from './pages/special-camp-question/view-special-question/view-special-question.component';
import { UpdateSpecialQuestionComponent } from './pages/special-camp-question/update-special-question/update-special-question.component';
import { AlphabetOnlyDirective } from './alphabet-only.directive';

const config: SocketIoConfig = {
url: environment.socketUrl, // socket server url;
options: {
// transports: ['websocket']
transports: ['polling']
}
}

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
    SchoolComponent,
    ViewSchoolComponent,
    UpdateSchoolComponent,
    CategoryComponent,
    ViewCategoryComponent,
    UpdateCategoryComponent,
    CampaignComponent,
    ViewCampaignComponent,
    UpdateCampaignComponent,
    QueCampaignComponent,
    ViewQueCampaignComponent,
    UpdateQueCampaignComponent,
    ClassComponent,
    ViewClassComponent,
    UpdateClassComponent,
    DialogComponent,
    UpdateQueComponent,
    ProvinceComponent,
    DistrictComponent,
    CommuneComponent,
    ViewProvinceComponent,
    ViewDistrictComponent,
    ViewCommuneComponent,
    UpdateCommuneComponent,
    UpdateProvinceComponent,
    UpdateDistrictComponent,
    BonusComponent,
    OneQueCampaignComponent,
    LoadingComponent,
    PreviewCampaignComponent,
    TeacherCategoryComponent,
    ViewTeacherCategoryComponent,
    UpdateTeacherCategoryComponent,
    ViewUserDetailsComponent,
    ReportByQuestionComponent,
    RegisterComponent,
    OnlyNumberDirective,
    UpdateUserComponent,
    BonusOptinUsersComponent,
    UserDxComponent,
    ActiveUsersComponent,
    InactiveUsersComponent,
    SpecialCampaignComponent,
    AddSpecialQuestionComponent,
    ViewSpecialQuestionComponent,
    UpdateSpecialQuestionComponent,
    AlphabetOnlyDirective
  ],
  imports: [
    NgMultiSelectDropDownModule.forRoot(),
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
    MatDialogModule,
    MatDatepickerModule,
    MatInputModule,
    MatNativeDateModule,
    MatRadioModule,
    MatButtonToggleModule,
    NgxPaginationModule,
    MatListModule,
    SocketIoModule.forRoot(config),
    MatProgressSpinnerModule,
    // DxButtonModule,
    // DxDataGridModule,
    // DxTemplateModule,
    MatTableModule,
    MatPaginatorModule,
    // DxToolbarModule
//NgxLoaderModule
//NotifierModule
],
providers: [SocketService,
  { provide: HTTP_INTERCEPTORS, useClass: BasicAuthInterceptor, multi: true },
  { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
  { provide: HTTP_INTERCEPTORS, useClass: LoaderInterceptor, multi: true },
  DatePipe
],
bootstrap: [AppComponent]
})
export class AppModule { }
