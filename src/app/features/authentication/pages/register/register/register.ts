import { Component,inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../../core/auth/services/auth.service';
import { DeviceInfoService } from '../../../../../core/auth/services/device-info.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService=inject(AuthService);
  private deviceInfo=inject(DeviceInfoService);

  loading = false;
  errorMessage = '';

  selectedImage: File | null = null;

  registerForm = this.fb.nonNullable.group({

    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    userName: ['', [Validators.required, Validators.minLength(3)]],

    email: ['', [Validators.required, Validators.email]],

    phone: [''],

    password: ['', [Validators.required, Validators.minLength(8)]],

    confirmPassword: ['', Validators.required]

  });

  onImageSelected(event: Event): void {

    const input = event.target as HTMLInputElement;

    this.selectedImage = input.files?.[0] ?? null;
  }

  submit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    const form = this.registerForm.getRawValue();

    if (form.password !== form.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const device = this.deviceInfo.getDeviceInfo();

    this.authService.Register({
      ...form,
      imageFile: this.selectedImage,
      ...device

    }).subscribe({
       next: () => {
        this.loading = false;
        void this.router.navigate(['/chat']);
      },
      error: error => {
        this.loading = false;
        this.errorMessage =
          error.error?.message ??
          error.message ??
          'Registration failed';
      }  
    });
  }
}
