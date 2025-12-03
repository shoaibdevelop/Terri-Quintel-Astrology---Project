import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface ChartResult {
  id: number;
  name: string;
  birthDate: string;
  birthTime: string;
  birthLocation: string;
  sunSign: string;
  moonSign: string;
  risingSign: string;
  planets: {
    sun: { sign: string; degree: number };
    moon: { sign: string; degree: number };
    mercury: { sign: string; degree: number };
    venus: { sign: string; degree: number };
    mars: { sign: string; degree: number };
  };
}

@Component({
  selector: 'app-task2',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="task2-container">
      <h2>Task 2: Birth Chart Calculator</h2>
      <p class="task-description">
        Enter your birth information to calculate your astrological birth chart.
      </p>
      
      <div class="content-wrapper">
        <!-- Form Section -->
        <div class="form-section">
          <form [formGroup]="chartForm" (ngSubmit)="onSubmit()" class="chart-form">
            <div class="form-group">
              <label for="birthDate" class="form-label">
                <span class="label-icon">📅</span>
                Birth Date *
              </label>
              <input
                type="date"
                id="birthDate"
                formControlName="birthDate"
                class="form-input"
                [class.input-error]="isFieldInvalid('birthDate')"
              />
              <div *ngIf="isFieldInvalid('birthDate')" class="error-message">
                <span class="error-icon">⚠️</span>
                Birth date is required
              </div>
            </div>

            <div class="form-group">
              <label for="birthTime" class="form-label">
                <span class="label-icon">🕐</span>
                Birth Time *
              </label>
              <input
                type="time"
                id="birthTime"
                formControlName="birthTime"
                class="form-input"
                [class.input-error]="isFieldInvalid('birthTime')"
              />
              <div *ngIf="isFieldInvalid('birthTime')" class="error-message">
                <span class="error-icon">⚠️</span>
                Birth time is required
              </div>
            </div>

            <div class="form-group">
              <label for="birthLocation" class="form-label">
                <span class="label-icon">📍</span>
                Birth Location *
              </label>
              <input
                type="text"
                id="birthLocation"
                formControlName="birthLocation"
                placeholder="e.g., New York, NY, USA"
                class="form-input"
                [class.input-error]="isFieldInvalid('birthLocation')"
              />
              <div *ngIf="isFieldInvalid('birthLocation')" class="error-message">
                <span class="error-icon">⚠️</span>
                Birth location is required
              </div>
            </div>

            <button
              type="submit"
              class="submit-btn"
              [disabled]="loading"
            >
              <span *ngIf="!loading">✨ Calculate Birth Chart</span>
              <span *ngIf="loading" class="loading-text">
                <span class="btn-spinner"></span>
                Calculating...
              </span>
            </button>
          </form>
        </div>

        <!-- Result Section -->
        <div *ngIf="calculatedChart" class="result-section">
          <div class="result-header">
            <h3>✨ Your Birth Chart</h3>
            <button (click)="resetForm()" class="reset-btn">Calculate Another</button>
          </div>

          <div class="result-card">
            <div class="result-title">
              <h4>{{ calculatedChart.name || 'Birth Chart' }}</h4>
            </div>

            <div class="result-info">
              <div class="info-row">
                <span class="info-label">📅 Birth Date:</span>
                <span class="info-value">{{ formatDate(calculatedChart.birthDate) }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">🕐 Birth Time:</span>
                <span class="info-value">{{ calculatedChart.birthTime }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">📍 Location:</span>
                <span class="info-value">{{ calculatedChart.birthLocation }}</span>
              </div>
            </div>

            <div class="signs-display">
              <h4 class="section-title">Core Signs</h4>
              <div class="signs-row">
                <div class="sign-box sun-box">
                  <div class="sign-icon">☀️</div>
                  <div class="sign-label">Sun Sign</div>
                  <div class="sign-value">{{ calculatedChart.sunSign }}</div>
                </div>
                <div class="sign-box moon-box">
                  <div class="sign-icon">🌙</div>
                  <div class="sign-label">Moon Sign</div>
                  <div class="sign-value">{{ calculatedChart.moonSign }}</div>
                </div>
                <div class="sign-box rising-box">
                  <div class="sign-icon">⬆️</div>
                  <div class="sign-label">Rising Sign</div>
                  <div class="sign-value">{{ calculatedChart.risingSign }}</div>
                </div>
              </div>
            </div>

            <div class="planets-display">
              <h4 class="section-title">Planetary Positions</h4>
              <div class="planets-grid">
                <div class="planet-row">
                  <span class="planet-icon">☀️</span>
                  <span class="planet-name">Sun</span>
                  <span class="planet-sign">{{ calculatedChart.planets.sun.sign }}</span>
                  <span class="planet-degree">{{ calculatedChart.planets.sun.degree.toFixed(2) }}°</span>
                </div>
                <div class="planet-row">
                  <span class="planet-icon">🌙</span>
                  <span class="planet-name">Moon</span>
                  <span class="planet-sign">{{ calculatedChart.planets.moon.sign }}</span>
                  <span class="planet-degree">{{ calculatedChart.planets.moon.degree.toFixed(2) }}°</span>
                </div>
                <div class="planet-row">
                  <span class="planet-icon">☿</span>
                  <span class="planet-name">Mercury</span>
                  <span class="planet-sign">{{ calculatedChart.planets.mercury.sign }}</span>
                  <span class="planet-degree">{{ calculatedChart.planets.mercury.degree.toFixed(2) }}°</span>
                </div>
                <div class="planet-row">
                  <span class="planet-icon">♀</span>
                  <span class="planet-name">Venus</span>
                  <span class="planet-sign">{{ calculatedChart.planets.venus.sign }}</span>
                  <span class="planet-degree">{{ calculatedChart.planets.venus.degree.toFixed(2) }}°</span>
                </div>
                <div class="planet-row">
                  <span class="planet-icon">♂</span>
                  <span class="planet-name">Mars</span>
                  <span class="planet-sign">{{ calculatedChart.planets.mars.sign }}</span>
                  <span class="planet-degree">{{ calculatedChart.planets.mars.degree.toFixed(2) }}°</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Error Display -->
        <div *ngIf="error" class="error-alert">
          <div class="error-icon-large">⚠️</div>
          <h4>Calculation Failed</h4>
          <p>{{ error }}</p>
          <button (click)="clearError()" class="close-error-btn">×</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .task2-container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 2rem;
    }

    h2 {
      color: #2c3e50;
      margin-bottom: 0.5rem;
      font-size: 2rem;
    }

    .task-description {
      color: #666;
      margin-bottom: 2rem;
      font-size: 1.1rem;
    }

    .content-wrapper {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    /* Form Section */
    .form-section {
      background: white;
      padding: 2rem;
      border-radius: 16px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .chart-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-label {
      font-weight: 600;
      color: #2c3e50;
      font-size: 1rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .label-icon {
      font-size: 1.25rem;
    }

    .form-input {
      padding: 0.875rem 1rem;
      border: 2px solid #e0e0e0;
      border-radius: 10px;
      font-size: 1rem;
      transition: all 0.3s;
      font-family: inherit;
    }

    .form-input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .form-input.input-error {
      border-color: #e53e3e;
    }

    .error-message {
      color: #e53e3e;
      font-size: 0.875rem;
      display: flex;
      align-items: center;
      gap: 0.25rem;
      margin-top: 0.25rem;
    }

    .error-icon {
      font-size: 1rem;
    }

    .submit-btn {
      padding: 1rem 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      margin-top: 1rem;
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(102, 126, 234, 0.3);
    }

    .submit-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .loading-text {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .btn-spinner {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    /* Result Section */
    .result-section {
      animation: slideIn 0.5s ease-out;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .result-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }

    .result-header h3 {
      color: #2c3e50;
      margin: 0;
      font-size: 1.75rem;
    }

    .reset-btn {
      padding: 0.625rem 1.25rem;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
    }

    .reset-btn:hover {
      background: #5568d3;
    }

    .result-card {
      background: white;
      padding: 2rem;
      border-radius: 16px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .result-title h4 {
      color: #2c3e50;
      margin: 0 0 1.5rem 0;
      font-size: 1.5rem;
    }

    .result-info {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      margin-bottom: 2rem;
      padding-bottom: 1.5rem;
      border-bottom: 2px solid #f0f0f0;
    }

    .info-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .info-label {
      color: #666;
      font-weight: 600;
    }

    .info-value {
      color: #2c3e50;
      font-weight: 500;
    }

    .section-title {
      color: #2c3e50;
      margin-bottom: 1rem;
      font-size: 1.25rem;
      font-weight: 600;
    }

    .signs-display {
      margin-bottom: 2rem;
    }

    .signs-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }

    .sign-box {
      padding: 1.5rem;
      border-radius: 12px;
      text-align: center;
      transition: transform 0.3s;
    }

    .sign-box:hover {
      transform: scale(1.05);
    }

    .sun-box {
      background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
    }

    .moon-box {
      background: linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%);
      color: white;
    }

    .rising-box {
      background: linear-gradient(135deg, #81ecec 0%, #00b894 100%);
    }

    .sign-icon {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }

    .sign-label {
      font-size: 0.875rem;
      opacity: 0.8;
      margin-bottom: 0.25rem;
    }

    .sign-value {
      font-size: 1.25rem;
      font-weight: 700;
    }

    .planets-grid {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .planet-row {
      display: grid;
      grid-template-columns: 2.5rem 1fr 1fr 1fr;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: #f8f9fa;
      border-radius: 10px;
      transition: all 0.3s;
    }

    .planet-row:hover {
      background: #e9ecef;
      transform: translateX(5px);
    }

    .planet-icon {
      font-size: 1.5rem;
      text-align: center;
    }

    .planet-name {
      font-weight: 600;
      color: #2c3e50;
    }

    .planet-sign {
      color: #667eea;
      font-weight: 600;
    }

    .planet-degree {
      color: #666;
      text-align: right;
    }

    /* Error Alert */
    .error-alert {
      background: #fff5f5;
      border: 2px solid #feb2b2;
      border-radius: 12px;
      padding: 2rem;
      text-align: center;
      position: relative;
      animation: shake 0.5s;
    }

    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-10px); }
      75% { transform: translateX(10px); }
    }

    .error-icon-large {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .error-alert h4 {
      color: #c53030;
      margin: 0 0 0.5rem 0;
    }

    .error-alert p {
      color: #742a2a;
      margin: 0;
    }

    .close-error-btn {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: none;
      border: none;
      font-size: 2rem;
      color: #c53030;
      cursor: pointer;
      padding: 0;
      width: 2rem;
      height: 2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      transition: background 0.3s;
    }

    .close-error-btn:hover {
      background: rgba(197, 48, 48, 0.1);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .task2-container {
        padding: 1rem;
      }

      .form-section,
      .result-card {
        padding: 1.5rem;
      }

      .signs-row {
        grid-template-columns: 1fr;
      }

      .planet-row {
        grid-template-columns: 2rem 1fr 1fr 1fr;
        gap: 0.5rem;
        font-size: 0.9rem;
      }

      h2 {
        font-size: 1.5rem;
      }

      .result-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }
    }
  `]
})
export class Task2Component {
  chartForm: FormGroup;
  calculatedChart: ChartResult | null = null;
  loading: boolean = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this.chartForm = this.fb.group({
      birthDate: ['', Validators.required],
      birthTime: ['', Validators.required],
      birthLocation: ['', Validators.required]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.chartForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit() {
    if (this.chartForm.invalid) {
      Object.keys(this.chartForm.controls).forEach(key => {
        this.chartForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.error = null;
    this.calculatedChart = null;

    const formValue = this.chartForm.value;

    this.http.post<any>('/api/charts/calculate', formValue)
      .subscribe({
        next: (response) => {
          this.calculatedChart = response.data;
          this.loading = false;
        },
        error: (err) => {
          this.error = err.error?.error || 'Failed to calculate birth chart. Please check if the backend server is running and try again.';
          this.loading = false;
          console.error('Error calculating chart:', err);
        }
      });
  }

  resetForm() {
    this.chartForm.reset();
    this.calculatedChart = null;
    this.error = null;
  }

  clearError() {
    this.error = null;
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}

