import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface Planet {
  sign: string;
  degree: number;
}

interface Chart {
  id: number;
  name: string;
  birthDate: string;
  birthTime: string;
  birthLocation: string;
  sunSign: string;
  moonSign: string;
  risingSign: string;
  planets: {
    sun: Planet;
    moon: Planet;
    mercury: Planet;
    venus: Planet;
    mars: Planet;
  };
}

@Component({
  selector: 'app-task1',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="task1-container">
      <h2>Task 1: Display Astrological Charts</h2>
      <p class="task-description">
        Explore astrological charts with detailed planetary positions and birth information.
      </p>
      
      <!-- Loading State -->
      <div *ngIf="loading" class="loading-container">
        <div class="spinner"></div>
        <p>Loading charts...</p>
      </div>

      <!-- Error State -->
      <div *ngIf="error" class="error-container">
        <div class="error-icon">⚠️</div>
        <h3>Oops! Something went wrong</h3>
        <p>{{ error }}</p>
        <button (click)="fetchCharts()" class="retry-btn">Try Again</button>
      </div>

      <!-- Charts Display -->
      <div *ngIf="!loading && !error" class="charts-grid">
        <div *ngFor="let chart of charts" class="chart-card">
          <div class="card-header">
            <h3 class="chart-name">{{ chart.name }}</h3>
            <div class="sun-sign-badge">{{ chart.sunSign }}</div>
          </div>

          <div class="card-body">
            <div class="birth-info">
              <div class="info-item">
                <span class="info-label">📅 Birth Date:</span>
                <span class="info-value">{{ formatDate(chart.birthDate) }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">🕐 Birth Time:</span>
                <span class="info-value">{{ chart.birthTime }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">📍 Location:</span>
                <span class="info-value">{{ chart.birthLocation }}</span>
              </div>
            </div>

            <div class="signs-section">
              <h4>Core Signs</h4>
              <div class="signs-grid">
                <div class="sign-item sun">
                  <span class="sign-icon">☀️</span>
                  <div>
                    <div class="sign-label">Sun</div>
                    <div class="sign-value">{{ chart.sunSign }}</div>
                  </div>
                </div>
                <div class="sign-item moon">
                  <span class="sign-icon">🌙</span>
                  <div>
                    <div class="sign-label">Moon</div>
                    <div class="sign-value">{{ chart.moonSign }}</div>
                  </div>
                </div>
                <div class="sign-item rising">
                  <span class="sign-icon">⬆️</span>
                  <div>
                    <div class="sign-label">Rising</div>
                    <div class="sign-value">{{ chart.risingSign }}</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="planets-section">
              <h4>Planetary Positions</h4>
              <div class="planets-list">
                <div class="planet-item">
                  <span class="planet-icon">☀️</span>
                  <span class="planet-name">Sun</span>
                  <span class="planet-sign">{{ chart.planets.sun.sign }}</span>
                  <span class="planet-degree">{{ chart.planets.sun.degree.toFixed(2) }}°</span>
                </div>
                <div class="planet-item">
                  <span class="planet-icon">🌙</span>
                  <span class="planet-name">Moon</span>
                  <span class="planet-sign">{{ chart.planets.moon.sign }}</span>
                  <span class="planet-degree">{{ chart.planets.moon.degree.toFixed(2) }}°</span>
                </div>
                <div class="planet-item">
                  <span class="planet-icon">☿</span>
                  <span class="planet-name">Mercury</span>
                  <span class="planet-sign">{{ chart.planets.mercury.sign }}</span>
                  <span class="planet-degree">{{ chart.planets.mercury.degree.toFixed(2) }}°</span>
                </div>
                <div class="planet-item">
                  <span class="planet-icon">♀</span>
                  <span class="planet-name">Venus</span>
                  <span class="planet-sign">{{ chart.planets.venus.sign }}</span>
                  <span class="planet-degree">{{ chart.planets.venus.degree.toFixed(2) }}°</span>
                </div>
                <div class="planet-item">
                  <span class="planet-icon">♂</span>
                  <span class="planet-name">Mars</span>
                  <span class="planet-sign">{{ chart.planets.mars.sign }}</span>
                  <span class="planet-degree">{{ chart.planets.mars.degree.toFixed(2) }}°</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div *ngIf="charts.length === 0" class="empty-state">
          <div class="empty-icon">🌟</div>
          <h3>No charts available</h3>
          <p>There are no astrological charts to display at the moment.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .task1-container {
      max-width: 1200px;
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

    /* Loading State */
    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 4rem;
      color: #666;
    }

    .spinner {
      width: 50px;
      height: 50px;
      border: 4px solid #f3f3f3;
      border-top: 4px solid #3498db;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 1rem;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    /* Error State */
    .error-container {
      text-align: center;
      padding: 3rem;
      background: #fff5f5;
      border: 2px solid #feb2b2;
      border-radius: 12px;
      color: #c53030;
    }

    .error-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .error-container h3 {
      color: #c53030;
      margin-bottom: 0.5rem;
    }

    .retry-btn {
      margin-top: 1rem;
      padding: 0.75rem 2rem;
      background: #3498db;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      transition: background 0.3s;
    }

    .retry-btn:hover {
      background: #2980b9;
    }

    /* Charts Grid */
    .charts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 2rem;
      margin-top: 2rem;
    }

    .chart-card {
      background: white;
      border-radius: 16px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .chart-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
    }

    .card-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 1.5rem;
      color: white;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .chart-name {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .sun-sign-badge {
      background: rgba(255, 255, 255, 0.2);
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 600;
    }

    .card-body {
      padding: 1.5rem;
    }

    /* Birth Info */
    .birth-info {
      margin-bottom: 1.5rem;
      padding-bottom: 1.5rem;
      border-bottom: 2px solid #f0f0f0;
    }

    .info-item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }

    .info-label {
      color: #666;
      font-weight: 600;
    }

    .info-value {
      color: #2c3e50;
      font-weight: 500;
    }

    /* Signs Section */
    .signs-section h4,
    .planets-section h4 {
      color: #2c3e50;
      margin-bottom: 1rem;
      font-size: 1.1rem;
      font-weight: 600;
    }

    .signs-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .sign-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem;
      background: #f8f9fa;
      border-radius: 10px;
      transition: background 0.3s;
    }

    .sign-item:hover {
      background: #e9ecef;
    }

    .sign-icon {
      font-size: 1.5rem;
    }

    .sign-label {
      font-size: 0.75rem;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .sign-value {
      font-size: 0.95rem;
      color: #2c3e50;
      font-weight: 600;
    }

    /* Planets Section */
    .planets-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .planet-item {
      display: grid;
      grid-template-columns: 2rem 1fr 1fr 1fr;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem;
      background: #f8f9fa;
      border-radius: 8px;
      transition: background 0.3s;
    }

    .planet-item:hover {
      background: #e9ecef;
    }

    .planet-icon {
      font-size: 1.25rem;
    }

    .planet-name {
      color: #2c3e50;
      font-weight: 600;
    }

    .planet-sign {
      color: #667eea;
      font-weight: 600;
    }

    .planet-degree {
      color: #666;
      font-size: 0.9rem;
      text-align: right;
    }

    /* Empty State */
    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
      color: #666;
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .empty-state h3 {
      color: #2c3e50;
      margin-bottom: 0.5rem;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .task1-container {
        padding: 1rem;
      }

      .charts-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .signs-grid {
        grid-template-columns: 1fr;
      }

      h2 {
        font-size: 1.5rem;
      }

      .chart-name {
        font-size: 1.25rem;
      }
    }
  `]
})
export class Task1Component implements OnInit {
  charts: Chart[] = [];
  loading: boolean = false;
  error: string | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchCharts();
  }

  fetchCharts() {
    this.loading = true;
    this.error = null;

    this.http.get<any>('/api/charts')
      .subscribe({
        next: (response) => {
          this.charts = response.data || [];
          this.loading = false;
        },
        error: (err) => {
          this.error = err.error?.error || 'Failed to load charts. Please check if the backend server is running.';
          this.loading = false;
          console.error('Error fetching charts:', err);
        }
      });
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

