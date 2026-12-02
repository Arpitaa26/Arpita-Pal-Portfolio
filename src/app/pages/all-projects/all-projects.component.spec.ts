import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AllProjectsComponent } from './all-projects.component';

describe('AllProjectsComponent', () => {
  let component: AllProjectsComponent;
  let fixture: ComponentFixture<AllProjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllProjectsComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(AllProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    document.body.style.overflow = '';
  });

  it('locks body scroll when opening a project modal and restores it on close and destroy', () => {
    const firstProject = component.allProjectCards()[0];
    component.onProjectClick(firstProject);
    expect(component.activeModalProject()).toBeTruthy();
    expect(document.body.style.overflow).toBe('hidden');

    component.closeModal();
    expect(component.activeModalProject()).toBeNull();
    expect(document.body.style.overflow).toBe('');

    const placeholder = component.allProjectCards().find(p => p.isPlaceholder)!;
    component.onProjectClick(placeholder);
    expect(component.selectedPlaceholder()).toBeTruthy();
    expect(document.body.style.overflow).toBe('hidden');

    component.ngOnDestroy();
    expect(document.body.style.overflow).toBe('');
  });
});
