import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-forgotpassword',
  templateUrl: './forgotpassword.component.html',
  styleUrls: ['./forgotpassword.component.css']
})
export class ForgotpasswordComponent {
  forgotForm!: FormGroup;
  submitted = false;
  errorMsg = '';
  successMsg = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.forgotForm = this.fb.group({
      username: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(4)]],
      confirmPassword: ['', Validators.required]
    });
  }

  get f() {
    return this.forgotForm.controls;
  }

  onSubmit() {
    this.submitted = true;
    if (this.forgotForm.invalid) return;

    const { username, newPassword, confirmPassword } = this.forgotForm.value;

    if (newPassword !== confirmPassword) {
      this.errorMsg = 'Passwords do not match!';
      return;
    }

    const success = this.auth.updatePassword(username, newPassword);

    if (success) {
      this.successMsg = 'Password updated successfully!';
      setTimeout(() => this.router.navigate(['/login']), 1500);
    } else {
      this.errorMsg = 'User not found!';
    }
  }
  showNewPassword = false;
showConfirmPassword = false;

togglePassword(field: string) {
  if (field === 'new') {
    this.showNewPassword = !this.showNewPassword;
  } else if (field === 'confirm') {
    this.showConfirmPassword = !this.showConfirmPassword;
  }
}

}
