import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportHazardPage } from './report-hazard.page';

describe('ReportHazardPage', () => {
  let component: ReportHazardPage;
  let fixture: ComponentFixture<ReportHazardPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportHazardPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
