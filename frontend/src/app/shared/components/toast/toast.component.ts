import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="toast toast-{{ toast.type }}" (click)="toastService.dismiss(toast.id)">
          <span class="toast-icon">{{ icons[toast.type] }}</span>
          <span class="toast-message">{{ toast.message }}</span>
        </div>
      }
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-width: 360px;
    }
    .toast {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      backdrop-filter: blur(12px);
      animation: slideIn 0.25s ease;
      border: 1px solid transparent;
    }
    .toast-icon { font-size: 16px; flex-shrink: 0; }
    .toast-success { background: rgba(63,185,80,.15); color: #3fb950; border-color: rgba(63,185,80,.3); }
    .toast-error   { background: rgba(248,81,73,.15); color: #f85149; border-color: rgba(248,81,73,.3); }
    .toast-info    { background: rgba(88,166,255,.15); color: #58a6ff; border-color: rgba(88,166,255,.3); }
    .toast-warning { background: rgba(210,153,34,.15); color: #d29922; border-color: rgba(210,153,34,.3); }
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(16px); }
      to   { opacity: 1; transform: translateX(0); }
    }
  `]
})
export class ToastComponent {
  toastService = inject(ToastService);
  icons: Record<string, string> = {
    success: '✓', error: '✕', info: 'ℹ', warning: '⚠'
  };
}
