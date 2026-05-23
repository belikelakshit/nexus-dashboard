// ============================================================
// Nexus Dashboard - Login Component
// Reactive form with validation and JWT auth
// ============================================================

import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { ToastComponent } from '../../../shared/components/toast/toast.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    ToastComponent,
  ],
  template: `
    <div class="login-root">
      <!-- Background grid decoration -->
      <div class="bg-grid" aria-hidden="true"></div>
      <div class="bg-glow" aria-hidden="true"></div>

      <div class="login-card animate-fade-in">
        <!-- Header -->
        <div class="login-header">
          <div class="login-logo">N</div>
          <h1 class="login-title">Nexus Dashboard</h1>
          <p class="login-subtitle">Sign in to your workspace</p>
        </div>

        <!-- Demo credentials hint -->
        <div class="demo-hint">
          <span class="demo-label">Demo accounts</span>
          <div class="demo-creds">
            <code>admin / admin123</code>
            <span class="demo-sep">·</span>
            <code>user / user123</code>
          </div>
        </div>

        <!-- Login Form -->
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="login-form">
          <mat-form-field appearance="fill">
            <mat-label>Username</mat-label>
            <input matInput formControlName="username" autocomplete="username" placeholder="Enter username" />
            @if (f['username'].invalid && f['username'].touched) {
              <mat-error>Username is required</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="fill">
            <mat-label>Password</mat-label>
            <input matInput [type]="showPwd() ? 'text' : 'password'"
                   formControlName="password" autocomplete="current-password" />
            <button mat-icon-button matSuffix type="button" (click)="showPwd.set(!showPwd())"
                    [attr.aria-label]="showPwd() ? 'Hide password' : 'Show password'">
              {{ showPwd() ? '🙈' : '👁' }}
            </button>
            @if (f['password'].invalid && f['password'].touched) {
              <mat-error>Password is required (min 6 chars)</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="fill">
            <mat-label>Role</mat-label>
            <mat-select formControlName="role">
              <mat-option value="user">General User</mat-option>
              <mat-option value="admin">Admin</mat-option>
            </mat-select>
            @if (f['role'].invalid && f['role'].touched) {
              <mat-error>Please select a role</mat-error>
            }
          </mat-form-field>

          @if (errorMsg()) {
            <div class="form-error animate-fade-in">
              <span>⚠</span> {{ errorMsg() }}
            </div>
          }

          <button type="submit" class="login-btn" [disabled]="loading()">
            @if (loading()) {
              <span class="btn-spinner"></span>
              <span>Authenticating...</span>
            } @else {
              <span>Sign in →</span>
            }
          </button>
        </form>
      </div>

      <app-toast />
    </div>
  `,
  styles: [`
    .login-root {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--nexus-bg);
      padding: 24px;
      position: relative;
      overflow: hidden;
    }
    .bg-grid {
      position: absolute; inset: 0; pointer-events: none;
      background-image:
        linear-gradient(var(--nexus-border) 1px, transparent 1px),
        linear-gradient(90deg, var(--nexus-border) 1px, transparent 1px);
      background-size: 40px 40px;
      opacity: 0.3;
    }
    .bg-glow {
      position: absolute;
      top: -200px; left: 50%;
      transform: translateX(-50%);
      width: 600px; height: 600px;
      background: radial-gradient(circle, rgba(88,166,255,0.08) 0%, transparent 70%);
      pointer-events: none;
    }
    .login-card {
      background: var(--nexus-surface);
      border: 1px solid var(--nexus-border);
      border-radius: 16px;
      padding: 40px;
      width: 100%;
      max-width: 420px;
      position: relative;
      z-index: 1;
      box-shadow: var(--nexus-shadow);
    }
    .login-header {
      text-align: center;
      margin-bottom: 24px;
    }
    .login-logo {
      width: 52px; height: 52px;
      background: var(--nexus-primary);
      color: white;
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: 24px; font-weight: 700;
      margin: 0 auto 16px;
    }
    .login-title {
      font-size: 22px;
      font-weight: 700;
      color: var(--nexus-text);
      margin-bottom: 6px;
    }
    .login-subtitle {
      font-size: 14px;
      color: var(--nexus-text-muted);
    }
    .demo-hint {
      background: var(--nexus-surface-2);
      border: 1px solid var(--nexus-border);
      border-radius: 8px;
      padding: 10px 14px;
      margin-bottom: 24px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .demo-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--nexus-text-muted); }
    .demo-creds { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    code { font-family: var(--font-mono); font-size: 12px; color: var(--nexus-primary); }
    .demo-sep { color: var(--nexus-text-muted); }
    .login-form { display: flex; flex-direction: column; gap: 12px; }
    .form-error {
      background: rgba(248,81,73,.1);
      border: 1px solid rgba(248,81,73,.3);
      border-radius: 8px;
      padding: 10px 14px;
      color: #f85149;
      font-size: 13px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .login-btn {
      margin-top: 8px;
      background: var(--nexus-primary);
      color: white;
      border: none;
      border-radius: 8px;
      padding: 13px 24px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: all 0.2s;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    .login-btn:hover:not(:disabled) { background: #79b8ff; }
    .login-btn:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-spinner {
      width: 16px; height: 16px;
      border: 2px solid rgba(255,255,255,.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class LoginComponent {
  private fb     = inject(FormBuilder);
  private auth   = inject(AuthService);
  private router = inject(Router);
  private toast  = inject(ToastService);

  loading  = signal(false);
  showPwd  = signal(false);
  errorMsg = signal('');

  loginForm = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role:     ['user', [Validators.required]],
  });

  get f() { return this.loginForm.controls; }

  onSubmit(): void {
    this.loginForm.markAllAsTouched();
    if (this.loginForm.invalid) return;

    this.loading.set(true);
    this.errorMsg.set('');

    const { username, password, role } = this.loginForm.value;

    this.auth.login({ username: username!, password: password!, role: role as 'admin' | 'user' })
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          this.toast.success(res.message || 'Login successful!');
          setTimeout(() => this.router.navigate(['/dashboard']), 400);
        },
        error: (err) => {
          this.loading.set(false);
          const msg = err.error?.error || 'Login failed. Check credentials.';
          this.errorMsg.set(msg);
        }
      });
  }
}
