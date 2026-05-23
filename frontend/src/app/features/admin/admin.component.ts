// ============================================================
// Nexus Dashboard - Admin Panel (User Management CRUD)
// ============================================================

import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { UsersService } from '../../core/services/users.service';
import { ToastService } from '../../core/services/toast.service';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { ToolbarComponent } from '../../shared/components/toolbar/toolbar.component';
import { SpinnerComponent } from '../../shared/components/spinner/spinner.component';
import { ToastComponent } from '../../shared/components/toast/toast.component';
import { User } from '../../shared/models/user.model';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatTableModule, MatDialogModule, MatButtonModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatCardModule,
    SidebarComponent, ToolbarComponent, SpinnerComponent, ToastComponent,
  ],
  template: `
    <div class="layout">
      <app-sidebar />
      <div class="main">
        <app-toolbar />
        <div class="content animate-fade-in">

          <!-- Page Header -->
          <div class="page-header">
            <div>
              <h2 class="page-title">Admin Panel</h2>
              <p class="page-sub text-muted">Manage users, roles, and access permissions</p>
            </div>
            <button class="btn-primary" (click)="openForm()">+ Add User</button>
          </div>

          <!-- User Form Panel -->
          @if (showForm()) {
            <div class="form-panel animate-fade-in">
              <div class="form-panel-header">
                <h3>{{ editingUser() ? 'Edit User' : 'Add New User' }}</h3>
                <button class="icon-btn" (click)="closeForm()">✕</button>
              </div>
              <form [formGroup]="userForm" (ngSubmit)="saveUser()" class="user-form">
                <div class="form-row">
                  <mat-form-field appearance="fill">
                    <mat-label>Full Name</mat-label>
                    <input matInput formControlName="name" placeholder="e.g. Jane Smith" />
                    @if (f['name'].invalid && f['name'].touched) {
                      <mat-error>Name is required</mat-error>
                    }
                  </mat-form-field>
                  <mat-form-field appearance="fill">
                    <mat-label>Username</mat-label>
                    <input matInput formControlName="username" [readonly]="!!editingUser()" />
                    @if (f['username'].invalid && f['username'].touched) {
                      <mat-error>Username is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <div class="form-row">
                  <mat-form-field appearance="fill">
                    <mat-label>Email</mat-label>
                    <input matInput formControlName="email" type="email" />
                    @if (f['email'].invalid && f['email'].touched) {
                      <mat-error>Valid email required</mat-error>
                    }
                  </mat-form-field>
                  <mat-form-field appearance="fill">
                    <mat-label>Role</mat-label>
                    <mat-select formControlName="role">
                      <mat-option value="user">General User</mat-option>
                      <mat-option value="admin">Admin</mat-option>
                    </mat-select>
                  </mat-form-field>
                </div>
                <div class="form-row">
                  <mat-form-field appearance="fill">
                    <mat-label>Status</mat-label>
                    <mat-select formControlName="status">
                      <mat-option value="active">Active</mat-option>
                      <mat-option value="inactive">Inactive</mat-option>
                    </mat-select>
                  </mat-form-field>
                  @if (!editingUser()) {
                    <mat-form-field appearance="fill">
                      <mat-label>Password</mat-label>
                      <input matInput formControlName="password" type="password" />
                    </mat-form-field>
                  }
                </div>
                <div class="form-actions">
                  <button type="button" class="btn-secondary" (click)="closeForm()">Cancel</button>
                  <button type="submit" class="btn-primary" [disabled]="savingUser()">
                    {{ savingUser() ? 'Saving...' : (editingUser() ? 'Update User' : 'Create User') }}
                  </button>
                </div>
              </form>
            </div>
          }

          <!-- Users Table -->
          <div class="table-card">
            <div class="table-header">
              <h3 class="table-title">All Users</h3>
              <span class="record-count font-mono">{{ users().length }} users</span>
            </div>

            @if (loading()) {
              <app-spinner />
            } @else {
              <table mat-table [dataSource]="users()" class="users-table">

                <ng-container matColumnDef="avatar">
                  <th mat-header-cell *matHeaderCellDef>User</th>
                  <td mat-cell *matCellDef="let u">
                    <div class="user-cell">
                      <div class="avatar" [class.avatar-admin]="u.role === 'admin'">{{ u.avatar }}</div>
                      <div>
                        <div class="user-name">{{ u.name }}</div>
                        <div class="user-email text-muted">{{ u.email }}</div>
                      </div>
                    </div>
                  </td>
                </ng-container>

                <ng-container matColumnDef="username">
                  <th mat-header-cell *matHeaderCellDef>Username</th>
                  <td mat-cell *matCellDef="let u">
                    <code class="font-mono" style="font-size:12px">{{ u.username }}</code>
                  </td>
                </ng-container>

                <ng-container matColumnDef="role">
                  <th mat-header-cell *matHeaderCellDef>Role</th>
                  <td mat-cell *matCellDef="let u">
                    <span class="badge" [class]="'badge-' + u.role">{{ u.role }}</span>
                  </td>
                </ng-container>

                <ng-container matColumnDef="status">
                  <th mat-header-cell *matHeaderCellDef>Status</th>
                  <td mat-cell *matCellDef="let u">
                    <span class="badge" [class]="'badge-' + u.status">{{ u.status }}</span>
                  </td>
                </ng-container>

                <ng-container matColumnDef="createdAt">
                  <th mat-header-cell *matHeaderCellDef>Joined</th>
                  <td mat-cell *matCellDef="let u" class="text-muted" style="font-size:13px">
                    {{ u.createdAt | date:'mediumDate' }}
                  </td>
                </ng-container>

                <ng-container matColumnDef="actions">
                  <th mat-header-cell *matHeaderCellDef>Actions</th>
                  <td mat-cell *matCellDef="let u">
                    <div class="action-btns">
                      <button class="action-btn edit" (click)="openForm(u)" title="Edit">✎</button>
                      <button class="action-btn delete" (click)="deleteUser(u)"
                              [disabled]="u.username === 'admin'" title="Delete">✕</button>
                    </div>
                  </td>
                </ng-container>

                <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
              </table>
            }
          </div>

        </div>
      </div>
    </div>
    <app-toast />
  `,
  styles: [`
    .layout { display: flex; min-height: 100vh; }
    .main { flex: 1; margin-left: var(--sidebar-width); display: flex; flex-direction: column; }
    .content { padding: 24px; display: flex; flex-direction: column; gap: 20px; }

    .page-header { display: flex; align-items: center; justify-content: space-between; }
    .page-title { font-size: 22px; font-weight: 700; }
    .page-sub { font-size: 13px; margin-top: 4px; }

    .btn-primary {
      background: var(--nexus-primary); color: white; border: none; border-radius: 8px;
      padding: 10px 18px; font-size: 14px; font-weight: 600; cursor: pointer;
      font-family: 'Plus Jakarta Sans', sans-serif; transition: all 0.15s;
    }
    .btn-primary:hover:not(:disabled) { background: #79b8ff; }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-secondary {
      background: var(--nexus-surface-2); color: var(--nexus-text); border: 1px solid var(--nexus-border);
      border-radius: 8px; padding: 10px 18px; font-size: 14px; cursor: pointer;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }

    .form-panel {
      background: var(--nexus-surface);
      border: 1px solid var(--nexus-primary);
      border-radius: 12px;
      overflow: hidden;
    }
    .form-panel-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 16px 24px;
      background: rgba(88,166,255,.06);
      border-bottom: 1px solid var(--nexus-border);
      h3 { font-size: 14px; font-weight: 600; }
    }
    .icon-btn {
      background: none; border: none; cursor: pointer; color: var(--nexus-text-muted);
      font-size: 14px; padding: 4px 8px; border-radius: 4px;
    }
    .icon-btn:hover { background: var(--nexus-surface-2); color: var(--nexus-warn); }
    .user-form { padding: 20px 24px; display: flex; flex-direction: column; gap: 12px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .form-actions { display: flex; gap: 10px; justify-content: flex-end; padding-top: 8px; }

    .table-card { background: var(--nexus-surface); border: 1px solid var(--nexus-border); border-radius: 12px; overflow: hidden; }
    .table-header { display: flex; align-items: center; justify-content: space-between; padding: 20px 24px; border-bottom: 1px solid var(--nexus-border); }
    .table-title { font-size: 15px; font-weight: 700; }
    .record-count { font-size: 13px; color: var(--nexus-text-muted); background: var(--nexus-surface-2); padding: 4px 10px; border-radius: 20px; border: 1px solid var(--nexus-border); }
    .users-table { width: 100%; }

    .user-cell { display: flex; align-items: center; gap: 10px; }
    .avatar {
      width: 34px; height: 34px; border-radius: 50%;
      background: var(--nexus-primary); color: white;
      display: flex; align-items: center; justify-content: center;
      font-size: 12px; font-weight: 700; flex-shrink: 0;
    }
    .avatar.avatar-admin { background: #d2a8ff; color: #0d1117; }
    .user-name { font-weight: 500; font-size: 14px; }
    .user-email { font-size: 12px; }

    .action-btns { display: flex; gap: 6px; }
    .action-btn {
      background: var(--nexus-surface-2); border: 1px solid var(--nexus-border);
      border-radius: 6px; padding: 5px 8px; cursor: pointer; font-size: 13px;
      color: var(--nexus-text-muted); transition: all 0.15s;
    }
    .action-btn.edit:hover { color: var(--nexus-primary); border-color: var(--nexus-primary); }
    .action-btn.delete:hover:not(:disabled) { color: var(--nexus-warn); border-color: var(--nexus-warn); }
    .action-btn:disabled { opacity: 0.3; cursor: not-allowed; }

    @media (max-width: 768px) {
      .form-row { grid-template-columns: 1fr; }
    }
  `]
})
export class AdminComponent implements OnInit {
  private usersService = inject(UsersService);
  private toast        = inject(ToastService);
  private fb           = inject(FormBuilder);

  loading    = signal(true);
  showForm   = signal(false);
  savingUser = signal(false);
  users      = signal<User[]>([]);
  editingUser = signal<User | null>(null);

  displayedColumns = ['avatar', 'username', 'role', 'status', 'createdAt', 'actions'];

  userForm = this.fb.group({
    name:     ['', Validators.required],
    username: ['', Validators.required],
    email:    ['', [Validators.required, Validators.email]],
    role:     ['user', Validators.required],
    status:   ['active', Validators.required],
    password: ['user123'],
  });

  get f() { return this.userForm.controls; }

  ngOnInit(): void { this.loadUsers(); }

  loadUsers(): void {
    this.loading.set(true);
    this.usersService.getAll().subscribe({
      next: (data) => { this.users.set(data); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  openForm(user?: User): void {
    this.editingUser.set(user ?? null);
    if (user) {
      this.userForm.patchValue({ name: user.name, username: user.username, email: user.email, role: user.role, status: user.status });
    } else {
      this.userForm.reset({ role: 'user', status: 'active', password: 'user123' });
    }
    this.showForm.set(true);
  }

  closeForm(): void { this.showForm.set(false); this.editingUser.set(null); }

  saveUser(): void {
    this.userForm.markAllAsTouched();
    if (this.userForm.invalid) return;
    this.savingUser.set(true);
    const val = this.userForm.value;
    const editing = this.editingUser();

    const call = editing
      ? this.usersService.update(editing.id, { name: val.name!, email: val.email!, role: val.role as 'admin' | 'user', status: val.status as 'active' | 'inactive' })
      : this.usersService.create({ name: val.name!, username: val.username!, email: val.email!, role: val.role as 'admin' | 'user', status: val.status as 'active' | 'inactive', password: val.password! });

    call.subscribe({
      next: (res) => {
        this.toast.success(res.message || 'User saved.');
        this.savingUser.set(false);
        this.closeForm();
        this.loadUsers();
      },
      error: (err) => {
        this.toast.error(err.error?.error || 'Failed to save user.');
        this.savingUser.set(false);
      }
    });
  }

  deleteUser(user: User): void {
    if (!confirm(`Delete user "${user.name}"? This cannot be undone.`)) return;
    this.usersService.delete(user.id).subscribe({
      next: (res) => { this.toast.success(res.message || 'User deleted.'); this.loadUsers(); },
      error: (err) => this.toast.error(err.error?.error || 'Failed to delete user.'),
    });
  }
}
