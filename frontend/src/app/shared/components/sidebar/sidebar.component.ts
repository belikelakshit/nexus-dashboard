import { Component, inject, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  adminOnly?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLinkActive],
  template: `
    <aside class="sidebar">
      <div class="sidebar-logo">
        <div class="logo-mark">N</div>
        <div class="logo-text">
          <span class="logo-name">Nexus</span>
          <span class="logo-sub">Dashboard</span>
        </div>
      </div>

      <nav class="sidebar-nav">
        <span class="nav-section-label">Main</span>
        @for (item of navItems; track item.route) {
          @if (!item.adminOnly || auth.isAdmin) {
            <a class="nav-item"
               [routerLink]="item.route"
               routerLinkActive="active"
               [routerLinkActiveOptions]="{exact: item.route === '/dashboard'}">
              <span class="nav-icon">{{ item.icon }}</span>
              <span class="nav-label">{{ item.label }}</span>
            </a>
          }
        }
      </nav>

      <div class="sidebar-footer">
        <div class="user-mini">
          <div class="user-avatar">{{ auth.currentUser?.avatar }}</div>
          <div class="user-info">
            <span class="user-name">{{ auth.currentUser?.name }}</span>
            <span class="badge" [class]="'badge-' + auth.currentUser?.role">
              {{ auth.currentUser?.role }}
            </span>
          </div>
        </div>
        <button class="logout-btn" (click)="auth.logout()" title="Logout">⇤</button>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: var(--sidebar-width);
      height: 100vh;
      background: var(--nexus-surface);
      border-right: 1px solid var(--nexus-border);
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0; left: 0;
      z-index: 100;
    }
    .sidebar-logo {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 20px 20px 16px;
      border-bottom: 1px solid var(--nexus-border);
    }
    .logo-mark {
      width: 36px; height: 36px;
      background: var(--nexus-primary);
      color: white;
      border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      font-weight: 700; font-size: 18px; flex-shrink: 0;
    }
    .logo-name { display: block; font-weight: 700; font-size: 15px; color: var(--nexus-text); }
    .logo-sub  { display: block; font-size: 11px; color: var(--nexus-text-muted); }
    .sidebar-nav {
      flex: 1;
      padding: 16px 12px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      overflow-y: auto;
    }
    .nav-section-label {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--nexus-text-muted);
      padding: 0 8px;
      margin-bottom: 4px;
    }
    .nav-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 10px;
      border-radius: 6px;
      color: var(--nexus-text-muted);
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.15s ease;
    }
    .nav-item:hover { background: var(--nexus-surface-2); color: var(--nexus-text); }
    .nav-item.active { background: rgba(88,166,255,.12); color: var(--nexus-primary); }
    .nav-icon { font-size: 16px; width: 20px; text-align: center; }
    .sidebar-footer {
      padding: 12px;
      border-top: 1px solid var(--nexus-border);
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .user-mini { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0; }
    .user-avatar {
      width: 32px; height: 32px;
      background: var(--nexus-primary);
      color: white;
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 11px; font-weight: 700; flex-shrink: 0;
    }
    .user-info { display: flex; flex-direction: column; min-width: 0; }
    .user-name { font-size: 12px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .logout-btn {
      background: none;
      border: 1px solid var(--nexus-border);
      color: var(--nexus-text-muted);
      border-radius: 6px;
      padding: 6px 8px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.15s;
      flex-shrink: 0;
    }
    .logout-btn:hover { background: var(--nexus-surface-2); color: var(--nexus-warn); border-color: var(--nexus-warn); }
  `]
})
export class SidebarComponent {
  auth = inject(AuthService);

  navItems: NavItem[] = [
    { label: 'Dashboard',  icon: '◈', route: '/dashboard' },
    { label: 'Records',    icon: '⊟', route: '/dashboard/records' },
    { label: 'Admin Panel',icon: '⚙', route: '/admin', adminOnly: true },
  ];
}
