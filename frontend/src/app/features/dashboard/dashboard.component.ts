// ============================================================
// Nexus Dashboard - Main Dashboard with Records Table
// ============================================================

import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../core/services/auth.service';
import { RecordsService } from '../../core/services/records.service';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { ToolbarComponent } from '../../shared/components/toolbar/toolbar.component';
import { SpinnerComponent } from '../../shared/components/spinner/spinner.component';
import { ToastComponent } from '../../shared/components/toast/toast.component';
import { Record } from '../../shared/models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    MatTableModule, MatSortModule, MatCardModule, MatButtonModule,
    SidebarComponent, ToolbarComponent, SpinnerComponent, ToastComponent,
  ],
  template: `
    <div class="layout">
      <app-sidebar />
      <div class="main">
        <app-toolbar />
        <div class="content animate-fade-in">

          <!-- Welcome Banner -->
          <div class="welcome-banner">
            <div class="welcome-text">
              <h2>Good day, <span class="highlight">{{ auth.currentUser?.name }}</span></h2>
              <p class="text-muted">Here's what's happening in your workspace today.</p>
            </div>
            <div class="welcome-badges">
              <span class="badge" [class]="'badge-' + auth.currentUser?.role">
                {{ auth.currentUser?.role === 'admin' ? '⚙ Admin' : '● User' }}
              </span>
              <span class="badge badge-active">● Online</span>
            </div>
          </div>

          <!-- Stats Row -->
          <div class="stats-row">
            @for (stat of stats(); track stat.label) {
              <div class="stat-card">
                <div class="stat-icon">{{ stat.icon }}</div>
                <div class="stat-body">
                  <span class="stat-value">{{ stat.value }}</span>
                  <span class="stat-label">{{ stat.label }}</span>
                </div>
                <div class="stat-change" [class.positive]="stat.positive">
                  {{ stat.trend }}
                </div>
              </div>
            }
          </div>

          <!-- Records Table -->
          <div class="table-card">
            <div class="table-header">
              <div>
                <h3 class="table-title">System Records</h3>
                <p class="table-sub text-muted">Access-controlled resource registry</p>
              </div>
              <span class="record-count font-mono">{{ records().length }} entries</span>
            </div>

            @if (loading()) {
              <app-spinner />
            } @else {
              <div class="table-wrapper">
                <table mat-table [dataSource]="records()" class="records-table">

                  <ng-container matColumnDef="id">
                    <th mat-header-cell *matHeaderCellDef>Record ID</th>
                    <td mat-cell *matCellDef="let r">
                      <code class="font-mono" style="font-size:12px;color:var(--nexus-text-muted)">{{ r.id }}</code>
                    </td>
                  </ng-container>

                  <ng-container matColumnDef="name">
                    <th mat-header-cell *matHeaderCellDef>Name</th>
                    <td mat-cell *matCellDef="let r">
                      <div class="record-name">{{ r.name }}</div>
                      <div class="record-desc text-muted">{{ r.description }}</div>
                    </td>
                  </ng-container>

                  <ng-container matColumnDef="accessLevel">
                    <th mat-header-cell *matHeaderCellDef>Access Level</th>
                    <td mat-cell *matCellDef="let r">
                      <span class="access-chip" [class]="'access-' + r.accessLevel">
                        {{ r.accessLevel.toUpperCase() }}
                      </span>
                    </td>
                  </ng-container>

                  <ng-container matColumnDef="status">
                    <th mat-header-cell *matHeaderCellDef>Status</th>
                    <td mat-cell *matCellDef="let r">
                      <span class="badge" [class]="'badge-' + r.status">{{ r.status }}</span>
                    </td>
                  </ng-container>

                  <ng-container matColumnDef="createdAt">
                    <th mat-header-cell *matHeaderCellDef>Created</th>
                    <td mat-cell *matCellDef="let r" class="text-muted" style="font-size:13px">
                      {{ r.createdAt | date:'mediumDate' }}
                    </td>
                  </ng-container>

                  <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                  <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
                </table>
              </div>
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

    .welcome-banner {
      display: flex; align-items: center; justify-content: space-between;
      background: var(--nexus-surface);
      border: 1px solid var(--nexus-border);
      border-radius: 12px;
      padding: 20px 24px;
    }
    .welcome-text h2 { font-size: 20px; font-weight: 700; margin-bottom: 4px; }
    .highlight { color: var(--nexus-primary); }
    .welcome-badges { display: flex; gap: 8px; }

    .stats-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
    .stat-card {
      background: var(--nexus-surface);
      border: 1px solid var(--nexus-border);
      border-radius: 12px;
      padding: 18px 20px;
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .stat-icon { font-size: 24px; flex-shrink: 0; }
    .stat-body { flex: 1; }
    .stat-value { display: block; font-size: 22px; font-weight: 700; font-family: var(--font-mono); }
    .stat-label { display: block; font-size: 12px; color: var(--nexus-text-muted); margin-top: 2px; }
    .stat-change { font-size: 12px; color: var(--nexus-text-muted); font-family: var(--font-mono); }
    .stat-change.positive { color: var(--nexus-accent); }

    .table-card {
      background: var(--nexus-surface);
      border: 1px solid var(--nexus-border);
      border-radius: 12px;
      overflow: hidden;
    }
    .table-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 20px 24px;
      border-bottom: 1px solid var(--nexus-border);
    }
    .table-title { font-size: 15px; font-weight: 700; }
    .table-sub { font-size: 12px; margin-top: 2px; }
    .record-count { font-size: 13px; color: var(--nexus-text-muted); background: var(--nexus-surface-2); padding: 4px 10px; border-radius: 20px; border: 1px solid var(--nexus-border); }
    .table-wrapper { overflow-x: auto; }
    .records-table { width: 100%; }
    .record-name { font-weight: 500; font-size: 14px; }
    .record-desc { font-size: 12px; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 280px; }
  `]
})
export class DashboardComponent implements OnInit {
  auth           = inject(AuthService);
  recordsService = inject(RecordsService);

  loading  = signal(true);
  records  = signal<Record[]>([]);
  stats    = signal([
    { icon: '◈', label: 'Total Records',  value: '0',  trend: '↑ 12%', positive: true  },
    { icon: '●', label: 'Active',          value: '0',  trend: '↑ 8%',  positive: true  },
    { icon: '⚠', label: 'Pending Review',  value: '0',  trend: '→ 0%',  positive: false },
    { icon: '⊘', label: 'Suspended',       value: '0',  trend: '↓ 2%',  positive: false },
  ]);

  displayedColumns = ['id', 'name', 'accessLevel', 'status', 'createdAt'];

  ngOnInit(): void {
    this.loadRecords();
  }

  loadRecords(): void {
    this.loading.set(true);
    this.recordsService.getAll().subscribe({
      next: (data) => {
        this.records.set(data);
        this.updateStats(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  private updateStats(data: Record[]): void {
    this.stats.update((s) => [
      { ...s[0], value: data.length.toString() },
      { ...s[1], value: data.filter(r => r.status === 'active').length.toString() },
      { ...s[2], value: data.filter(r => r.status === 'pending').length.toString() },
      { ...s[3], value: data.filter(r => r.status === 'suspended').length.toString() },
    ]);
  }
}
