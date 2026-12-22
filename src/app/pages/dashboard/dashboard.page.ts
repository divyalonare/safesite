import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonIcon,
  IonButtons,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonPopover,
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  shieldCheckmark,
  notificationsOutline,
  documentTextOutline,
  timeOutline,
  constructOutline,
  checkmarkCircleOutline,
  warningOutline,
  cameraOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonIcon,
    IonButtons,
    IonButton,
    IonGrid,
    IonRow,
    IonCol,
    IonPopover,
  ],
})
export class DashboardPage implements OnInit {
  userName = 'Divya';
  greeting = '';

  // Sample counts until we connect the reports database.
  pending = 5;
  inProgress = 3;
  resolved = 4;
  critical = 2;

  // Critical is a severity, so these reports already belong to a status.
  get totalReported() {
    return this.pending + this.inProgress + this.resolved;
  }

  get stats() {
    return [
      {
        title: 'Total Reported',
        count: this.totalReported,
        icon: 'document-text-outline',
        color: '#2563eb',
        background: '#dbeafe',
      },
      { title: 'Pending', count: this.pending, icon: 'time-outline', color: '#b45309', background: '#fef3c7' },
      {
        title: 'In Progress',
        count: this.inProgress,
        icon: 'construct-outline',
        color: '#7c3aed',
        background: '#ede9fe',
      },
      {
        title: 'Resolved',
        count: this.resolved,
        icon: 'checkmark-circle-outline',
        color: '#047857',
        background: '#d1fae5',
      },
      {
        title: 'Critical Issues',
        count: this.critical,
        icon: 'warning-outline',
        color: '#be123c',
        background: '#ffe4e6',
      },
    ];
  }

  constructor(private router: Router) {
    addIcons({
      shieldCheckmark,
      notificationsOutline,
      documentTextOutline,
      timeOutline,
      constructOutline,
      checkmarkCircleOutline,
      warningOutline,
      cameraOutline,
    });
  }

  openReportPage() {
    this.router.navigate(['/report-hazard']);
  }

  ngOnInit() {
    const hour = new Date().getHours();

    if (hour < 12) {
      this.greeting = 'Good Morning';
    } else if (hour < 17) {
      this.greeting = 'Good Afternoon';
    } else {
      this.greeting = 'Good Evening';
    }
  }
}
