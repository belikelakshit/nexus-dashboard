import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="spinner-overlay">
      <div class="spinner-container">
        <div class="spinner-ring"></div>
        <span class="spinner-text">Loading...</span>
      </div>
    </div>
  `,
  styles: [`
    .spinner-overlay {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 48px;
    }
    .spinner-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
    .spinner-ring {
      width: 40px;
      height: 40px;
      border: 3px solid var(--nexus-border);
      border-top-color: var(--nexus-primary);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    .spinner-text {
      font-size: 13px;
      color: var(--nexus-text-muted);
      font-family: var(--font-mono);
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class SpinnerComponent {}
