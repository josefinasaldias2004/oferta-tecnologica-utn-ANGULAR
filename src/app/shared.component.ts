import { NgFor, NgIf } from '@angular/common';
import { Component, Input, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';

export interface SearchOption {
  label: string;
  route: string;
  keywords: string[];
}

@Component({
  selector: 'utn-search-bar',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, RouterLink, MatButtonModule, MatFormFieldModule, MatIconModule, MatInputModule],
  template: `
    <div class="search-panel section-search">
      <form class="search-box" role="search" (ngSubmit)="search()">
        <mat-form-field appearance="outline" class="search-field">
          <mat-label>{{ searchLabel }}</mat-label>
          <input matInput
          type="search"
          [(ngModel)]="query"
          name="query"
          (input)="onSearchInput($event)"
          [attr.aria-label]="searchLabel"
          />
          <mat-icon matPrefix>search</mat-icon>
        </mat-form-field>
        <button mat-flat-button color="accent" type="submit">Buscar</button>
      </form>

      <div *ngIf="query.trim() && matches.length" class="search-results" aria-live="polite">
        <p class="search-results-summary">{{ matches.length === 1 ? 'Un resultado' : matches.length + ' resultados' }}. Elegí una opción para continuar.</p>
        <button *ngFor="let option of matches" type="button" class="search-result-item" (click)="selectSuggestion(option)">
          <span>{{ option.label }}</span>
        </button>
      </div>
      <div *ngIf="query.trim() && !matches.length" class="search-empty" aria-live="polite">
        <p><strong>Sin resultados.</strong> Probá con otro término o <a routerLink="/vinculacion" fragment="contacto">consultanos directamente</a>.</p>
      </div>
    </div>
  `
})
export class SearchBarComponent implements OnDestroy {
  @Input() options: SearchOption[] = [];
  @Input() searchLabel = 'Buscar en la oferta tecnológica';
  query = '';
  matches: SearchOption[] = [];
  private readonly queryChanges = new Subject<string>();
  private readonly destroy$ = new Subject<void>();

  private readonly searchOptions: SearchOption[] = [
    { label: 'Oferta tecnológica', route: '/', keywords: ['oferta', 'portada', 'inicio', 'home'] },
    { label: 'Vinculación e Innovación Tecnológica', route: '/vinculacion', keywords: ['vinculacion', 'vinculación', 'servicios', 'capacitacion', 'capacitación', 'innovacion', 'asesoramiento', 'certificacion'] },
    { label: 'LEA', route: '/lea', keywords: ['lea', 'laboratorio', 'ambiental', 'analisis', 'ensayos', 'agua', 'suelo', 'medio ambiente'] },
    { label: 'Secretaría de Extensión Universitaria', route: '/secretaria', keywords: ['secretaria', 'extension', 'extensión', 'cursos', 'capacitacion', 'comunidad', 'universitaria'] },
    { label: 'Grupos de Investigación', route: '/investigacion', keywords: ['investigacion', 'investigación', 'grupos', 'proyectos', 'desarrollo', 'tecnologia', 'tecnología'] }
  ];

  constructor(private readonly router: Router) {
    this.queryChanges.pipe(debounceTime(180), distinctUntilChanged(), takeUntil(this.destroy$)).subscribe((query) => {
      this.matches = this.getMatches(query);
    });
  }

  private normalize(value: string): string {
    return value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  onSearchInput(event?: Event): void {
    const query = event?.target instanceof HTMLInputElement ? event.target.value : this.query;
    this.query = query;
    this.queryChanges.next(query);
  }

  private getMatches(term: string): SearchOption[] {
    const normalized = this.normalize(term);
    if (!normalized) return [];

    const options = this.options.length ? this.options : this.searchOptions;
    return options.filter((option) =>
      option.keywords.some((keyword) => {
        const normalizedKeyword = this.normalize(keyword);
        return normalizedKeyword.includes(normalized) || normalized.includes(normalizedKeyword);
      })
    );
  }

  search(): void {
    this.matches = this.getMatches(this.query);
    if (this.matches.length === 1) {
      this.selectSuggestion(this.matches[0]);
    }
  }

  selectSuggestion(option: SearchOption): void {
    this.query = option.label;
    this.matches = [];
    this.router.navigateByUrl(option.route);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.queryChanges.complete();
  }
}

@Component({
  selector: 'utn-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatButtonModule, MatIconModule, MatToolbarModule],
  template: `
    <mat-toolbar class="topbar">
      <a routerLink="/" class="brand" aria-label="UTN FRSN, ir a Inicio">
        <img src="/assets/logo-utn.png" alt="Logo UTN">
        <span>UTN FRSN</span>
      </a>
      <nav class="primary-nav" id="primary-navigation" aria-label="Navegación principal" [class.open]="isMenuOpen">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" (click)="closeMenu()">Inicio</a>
        <a routerLink="/vinculacion" routerLinkActive="active" (click)="closeMenu()">Servicios tecnológicos</a>
        <a routerLink="/investigacion" routerLinkActive="active" (click)="closeMenu()">Investigación</a>
        <a routerLink="/lea" routerLinkActive="active" (click)="closeMenu()">LEA</a>
        <a routerLink="/secretaria" routerLinkActive="active" (click)="closeMenu()">Extensión</a>
        <a routerLink="/vinculacion" fragment="contacto" (click)="closeMenu()">Contacto</a>
      </nav>
      <div class="header-actions">
        <button mat-icon-button class="menu-toggle" type="button" (click)="toggleMenu()" [attr.aria-expanded]="isMenuOpen" aria-controls="primary-navigation" [attr.aria-label]="isMenuOpen ? 'Cerrar menú' : 'Abrir menú'">
          <mat-icon>{{ isMenuOpen ? 'close' : 'menu' }}</mat-icon>
        </button>
        <button mat-icon-button class="theme-toggle" type="button" (click)="toggleTheme()" [attr.aria-label]="isDark ? 'Activar modo claro' : 'Activar modo oscuro'">
          <mat-icon>{{ isDark ? 'dark_mode' : 'light_mode' }}</mat-icon>
        </button>
      </div>
    </mat-toolbar>
  `
})
export class HeaderComponent {
  isDark = localStorage.getItem('utn-theme') === 'dark';
  isMenuOpen = false;

  constructor() {
    document.documentElement.classList.toggle('dark-theme', this.isDark);
  }

  toggleTheme(): void {
    this.isDark = !this.isDark;
    document.documentElement.classList.toggle('dark-theme', this.isDark);
    localStorage.setItem('utn-theme', this.isDark ? 'dark' : 'light');
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }
}

@Component({ selector: 'utn-footer', standalone: true, imports: [RouterLink], template: `<footer class="footer"><div class="footer-info"><strong>UTN Facultad Regional San Nicolás</strong><span>Colón 332, San Nicolás de los Arroyos</span><span>(03461) 421000</span></div><div class="footer-links"><a routerLink="/">Portada</a><a routerLink="/vinculacion">Servicios</a><a routerLink="/investigacion">Investigación</a><a routerLink="/vinculacion" fragment="contacto">Contacto</a></div></footer>` })
export class FooterComponent {}

@Component({ selector: 'utn-contact', standalone: true, imports: [MatButtonModule, MatFormFieldModule, MatInputModule], template: `
<section class="contact"><div><p class="eyebrow">Estamos para ayudarte</p><h2>Conversemos sobre tu proyecto</h2><p>Escribinos y nuestro equipo te contactará para orientarte.</p></div>
<form (submit)="send($event)"><mat-form-field appearance="outline"><mat-label>Nombre</mat-label><input matInput name="name" required></mat-form-field><mat-form-field appearance="outline"><mat-label>Email</mat-label><input matInput name="email" type="email" required></mat-form-field><mat-form-field appearance="outline"><mat-label>Mensaje</mat-label><textarea matInput name="message" required></textarea></mat-form-field><button mat-flat-button color="primary">Enviar consulta</button></form></section>` })
export class ContactComponent {
  @Input() email = 'vinculacionfrsn@frsn.utn.edu.ar';
  send(event: SubmitEvent): void { event.preventDefault(); const form = event.target as HTMLFormElement; const data = new FormData(form); const subject = encodeURIComponent('Consulta desde el sitio UTN'); const body = encodeURIComponent(`Nombre: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`); window.location.href = `mailto:${this.email}?subject=${subject}&body=${body}`; }
}