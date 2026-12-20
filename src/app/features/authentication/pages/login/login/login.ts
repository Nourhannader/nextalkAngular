import { AuthService } from './../../../../../core/auth/services/auth.service';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DeviceInfoService } from '../../../../../core/auth/services/device-info.service';



@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private deviceInfo = inject(DeviceInfoService);
  private router = inject(Router);

  loading=false;
  errorMessage='';

  loginForm = this.fb.nonNullable.group({

    email: ['', [Validators.required, Validators.email]],

    password: ['', [Validators.required]]

  });

  submit() :void{
    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }
    this.loading=true;
    this.errorMessage='';

    const device=this.deviceInfo.getDeviceInfo();
    this.authService.Login({
      ...this.loginForm.getRawValue(),
      ...device
    }).subscribe({
      next:() => {
        this.loading=false;
        void this.router.navigate(['/chat']);
      },
      error: error => {
        this.loading = false;
        this.errorMessage =
          error.error?.message ??
          error.message ?? 'Login failed';

      }
    });
  }
}
