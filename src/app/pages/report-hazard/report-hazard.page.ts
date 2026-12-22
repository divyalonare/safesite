import { ReportService } from '../../services/report.service';
import { Geolocation } from '@capacitor/geolocation';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Component, inject, OnDestroy, signal } from '@angular/core';
import {
  IonInput,
  IonSpinner,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonBackButton,
  IonButtons,
  IonButton,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonIcon,
} from '@ionic/angular';
import { Camera, CameraErrorCode, MediaTypeSelection } from '@capacitor/camera';
import { addIcons } from 'ionicons';
import { cameraOutline, locationOutline, imagesOutline, trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-report-hazard',
  templateUrl: './report-hazard.page.html',
  styleUrls: ['./report-hazard.page.scss'],
  imports: [
    ReactiveFormsModule,
    IonInput,
    IonSpinner,
    IonSelect,
    IonSelectOption,
    IonTextarea,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonBackButton,
    IonButtons,
    IonButton,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonIcon,
  ],
})
export class ReportHazardPage implements OnDestroy {
  readonly imageUrl = signal('');
  readonly busy = signal(false);
  readonly error = signal('');
  private destroyed = false;

  private fb = inject(FormBuilder);
  readonly categories = [
    'Electrical Hazard',
    'Fire Hazard',
    'Water Leakage',
    'Slippery Floor',
    'Equipment Damage',
    'Chemical Hazard',
    'Structural Damage',
    'Blocked Emergency Exit',
    'Other',
  ];
  readonly hazardForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100), Validators.pattern(/\S/)]],
    category: ['', Validators.required],
    severity: ['', Validators.required],
    location: ['', [Validators.required, Validators.pattern(/\S/)]],
    description: [
      '',
      [Validators.required, Validators.minLength(10), Validators.maxLength(500), Validators.pattern(/\S/)],
    ],
  });
  readonly fields = this.hazardForm.controls;
  private store = inject(ReportService);
  readonly saved = signal(false);
  readonly saveError = signal('');

  readonly locating = signal(false);
  readonly locationError = signal('');
  readonly coordinates = signal<{ latitude: number; longitude: number; accuracy: number } | null>(null);

  async detectLocation() {
    if (this.locating()) return;
    this.locating.set(true);
    this.locationError.set('');
    this.saved.set(false);
    try {
      const { coords } = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 0,
      });
      if (this.destroyed) return;
      const { latitude, longitude, accuracy } = coords;
      this.coordinates.set({ latitude, longitude, accuracy });
      this.fields.location.clearValidators();
      this.fields.location.updateValueAndValidity();
    } catch (error) {
      const code = (error as { code?: number | string })?.code;
      if (code === 1 || code === 'OS-PLUG-GLOC-0003' || code === 'OS-PLUG-GLOC-0008') {
        this.locationError.set('Location access denied. Allow access in settings or enter the location manually.');
      } else if (code === 3 || code === 'OS-PLUG-GLOC-0010') {
        this.locationError.set('Location timed out. Try again or enter the location manually.');
      } else {
        this.locationError.set('Location unavailable. Check location services or enter the location manually.');
      }
    } finally {
      this.locating.set(false);
    }
  }

  removeLocation() {
    this.coordinates.set(null);
    this.saved.set(false);
    this.fields.location.setValidators([Validators.required, Validators.pattern(/\S/)]);
    this.fields.location.updateValueAndValidity();
  }

  async submitReport() {
    if (this.locating() || this.busy()) return;
    this.saved.set(false);
    if (this.hazardForm.invalid) {
      this.hazardForm.markAllAsTouched();
      return;
    }
    this.busy.set(true);
    this.saveError.set('');
    try {
      await this.store.save({
        ...this.hazardForm.getRawValue(),
        image: this.imageUrl(),
        coordinates: this.coordinates(),
      });
      this.hazardForm.reset();
      this.removeLocation();
      this.locationError.set('');
      this.removePhoto();
      this.saved.set(true);
    } catch {
      this.saveError.set('Could not save the report. Check device storage and the selected photo, then try again.');
    } finally {
      this.busy.set(false);
    }
  }

  constructor() {
    addIcons({ cameraOutline, locationOutline, imagesOutline, trashOutline });
  }

  async selectPhoto(source: 'camera' | 'gallery') {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    let url: string | undefined;
    try {
      if (source === 'camera') {
        const photo = await Camera.takePhoto({ quality: 90, webUseInput: true });
        url = photo.webPath;
      } else {
        const gallery = await Camera.chooseFromGallery({
          mediaType: MediaTypeSelection.Photo,
          allowMultipleSelection: false,
          webUseInput: true,
        });
        url = gallery.results[0]?.webPath;
      }
      if (!url) throw new Error('Missing photo');
      // Keep the previous photo until the replacement is ready.
      const preview = new Image();
      preview.src = url;
      await preview.decode();
      if (this.destroyed) return;
      this.removePhoto();
      this.imageUrl.set(url);
    } catch (err) {
      const { code, message } = err as { code?: string; message?: string };
      if (
        code === CameraErrorCode.TakePhotoCancelled ||
        code === CameraErrorCode.ChooseMediaCancelled ||
        /cancel/i.test(message ?? '')
      )
        return;
      if (code === CameraErrorCode.CameraPermissionDenied || code === CameraErrorCode.GalleryPermissionDenied) {
        this.error.set('Access denied. Allow camera or photo access in your device settings and try again.');
      } else if (code === CameraErrorCode.NoCameraAvailable) {
        this.error.set('No camera available. Choose a photo from your gallery.');
      } else {
        this.error.set('Could not open the photo. Try again or choose another image.');
      }
    } finally {
      if (url && url !== this.imageUrl()) this.release(url);
      this.busy.set(false);
    }
  }

  private release(url: string) {
    if (url.startsWith('blob:')) URL.revokeObjectURL(url);
  }

  removePhoto() {
    this.saved.set(false);
    this.release(this.imageUrl());
    this.imageUrl.set('');
    this.error.set('');
  }

  ngOnDestroy() {
    this.destroyed = true;
    this.removePhoto();
  }
}
