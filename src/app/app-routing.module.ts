import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { BaseLayoutComponent } from "./Layout/base-layout/base-layout.component";
import { PagesLayoutComponent } from "./Layout/pages-layout/pages-layout.component";

import { ForgotPasswordComponent } from "./DemoPages/UserPages/forgot-password/forgot-password.component";
import { ForgotPasswordBoxedComponent } from "./DemoPages/UserPages/forgot-password-boxed/forgot-password-boxed.component";
import { LoginBoxedComponent } from "./DemoPages/UserPages/login-boxed/login-boxed.component";
import { RegisterBoxedComponent } from "./DemoPages/UserPages/register-boxed/register-boxed.component";
import { RegisterComponent } from "./DemoPages/UserPages/register/register.component";
import { AuthGuard } from "./Business/Guards/AuthGuard";
import { appRoutes } from "./app-routes";

@NgModule({
  imports: [
    RouterModule.forRoot(appRoutes, {
      anchorScrolling: "enabled",
      relativeLinkResolution: "legacy",
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule { 

  
}
