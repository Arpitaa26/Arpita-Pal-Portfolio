import { Component, EventEmitter, HostListener, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../models/project.model';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-case-study-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './case-study-modal.component.html',
  styleUrls: ['./case-study-modal.component.scss']
})
export class CaseStudyModalComponent implements OnChanges {
  private navigationService = inject(NavigationService);

  @Input() project: Project | null = null;
  @Output() close = new EventEmitter<void>();

  activeImageIndex: number = 0;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['project']) {
      this.activeImageIndex = 0;
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey() {
    if (this.project) {
      this.closeModal();
    }
  }

  closeModal() {
    this.close.emit();
  }

  discussProject(event: Event) {
    event.preventDefault();
    this.closeModal();
    this.navigationService.scrollToSection('contact');
  }

  setImage(index: number) {
    this.activeImageIndex = index;
  }
}
