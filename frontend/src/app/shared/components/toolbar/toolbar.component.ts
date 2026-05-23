import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="toolbar">
      <div class="toolbar-breadcrumb">
        <span class="breadcrumb-app">Nexus</span>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">{{ pageTitle }}</span>
      </div>
      <div class="toolbar-actions">
        <div class="user-pill">
          <div class="user-dot" [class.admin-dot]="auth.isAdmin"></div>
          <span class="user-pill-name">{{ auth.currentUser?.name }}</span>
          <span class="badge" [class]="'badge-' + auth.currentUser?.role">
            {{ auth.currentUser?.role }}
          </span>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .toolbar {
      height: var(--header-height);
      background: var(--nexus-surface);
      border-bottom: 1px solid var(--nexus-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      position: sticky;
      top: 0;
      z-index: 50;
      margin-left: var(--sidebar-width);
    }
    .toolbar-breadcrumb { display: flex; align-items: center; gap: 8px; }
    .breadcrumb-app { font-size: 13px; color: var(--nexus-text-muted); }
    .breadcrumb-sep { color: var(--nexus-border); }
    .breadcrumb-current { font-size: 13px; font-weight: 600; color: var(--nexus-text); }
    .toolbar-actions { display: flex; align-items: center; gap: 12px; }
    .user-pill {
      display: flex; align-items: center; gap: 8px;
      background: var(--nexus-surface-2);
      border: 1px solid var(--nexus-border);
      border-radius: 20px;
      padding: 6px 12px;
    }
    .user-dot {
      width: 8px; height: 8px;
      border-radius: 50%;
      background: var(--nexus-accent);
    }
    .user-dot.admin-dot { background: var(--nexus-admin-badge); }
    .user-pill-name { font-size: 13px; font-weight: 500; }
  `]
})
export class ToolbarComponent {
  auth = inject(AuthService);
  get pageTitle(): string {
    const path = window.location.pathname;
    if (path.includes('admin')) return 'Admin Panel';
    if (path.includes('records')) return 'Records';
    return 'Overview';
  }
}
