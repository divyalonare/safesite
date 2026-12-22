import { ReportService } from '../../services/report.service';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { Component, inject, OnInit } from '@angular/core';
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
    DatePipe,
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

  readonly store = inject(ReportService);
  get stats() {
    const reports = this.store.reports();
    const count = (status: string) => reports.filter((report) => report.status === status).length;
    return [
      {
        title: 'Total Reported',
        count: reports.length,
        icon: 'document-text-outline',
        color: '#2563eb',
        background: '#dbeafe',
      },
      { title: 'Pending', count: count('Pending'), icon: 'time-outline', color: '#b45309', background: '#fef3c7' },
      {
        title: 'In Progress',
        count: count('In Progress'),
        icon: 'construct-outline',
        color: '#7c3aed',
        background: '#ede9fe',
      },
      {
        title: 'Resolved',
        count: count('Resolved'),
        icon: 'checkmark-circle-outline',
        color: '#047857',
        background: '#d1fae5',
      },
      {
        title: 'High Severity',
        count: reports.filter((report) => report.severity === 'high').length,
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
