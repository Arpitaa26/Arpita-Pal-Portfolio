import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  /** Navigates to the home route if needed, then smoothly scrolls to the target section. */
  scrollToSection(targetId: string, onScrolled?: () => void): void {
    if (!this.isBrowser) return;

    const performScroll = () => {
      if (targetId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        onScrolled?.();
        return;
      }

      const element = document.getElementById(targetId);
      if (element) {
        const navOffset = 80;
        const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - navOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        onScrolled?.();
      }
    };

    if (this.router.url.includes('all-projects')) {
      this.router.navigate(['/']).then(() => {
        setTimeout(performScroll, 150);
      });
    } else {
      performScroll();
    }
  }
}
