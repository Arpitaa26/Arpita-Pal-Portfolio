import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SimpleChange } from '@angular/core';
import { CaseStudyModalComponent } from './case-study-modal.component';
import { PROJECTS_DATA } from '../../data/projects.data';

describe('CaseStudyModalComponent', () => {
  let component: CaseStudyModalComponent;
  let fixture: ComponentFixture<CaseStudyModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaseStudyModalComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(CaseStudyModalComponent);
    component = fixture.componentInstance;
  });

  it('resets activeImageIndex to 0 when project input changes', () => {
    component.project = PROJECTS_DATA[0];
    component.setImage(4);
    expect(component.activeImageIndex).toBe(4);

    component.project = PROJECTS_DATA[2];
    component.ngOnChanges({
      project: new SimpleChange(PROJECTS_DATA[0], PROJECTS_DATA[2], false)
    });

    expect(component.activeImageIndex).toBe(0);
  });

  it('emits close on Escape key when a project is open', () => {
    let closed = false;
    component.close.subscribe(() => {
      closed = true;
    });
    component.project = PROJECTS_DATA[0];

    component.onEscapeKey();
    expect(closed).toBe(true);
  });
});
