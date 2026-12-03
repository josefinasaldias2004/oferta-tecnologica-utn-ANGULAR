import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HeaderComponent, SearchBarComponent, SearchOption } from './shared.component';
import { SERVICES } from './vinculacion.component';

interface VinculationServiceCard {
  slug: string;
  title: string;
  text: string;
  route: string;
  kind: string;
  image: string;
  imageAlt: string;
}

interface VinculationServiceGroup {
  id: string;
  title: string;
  description: string;
  category: string;
  services: VinculationServiceCard[];
}

@Component({
  selector: 'utn-vinculacion-home',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, RouterLink, HeaderComponent, SearchBarComponent],
  template: `
    <utn-header />
    <main class="page vinc-page">
      <section class="hero service-hero vinc-hero">
        <div class="container hero-inner">
          <p class="eyebrow">Secretaría de Vinculación e Innovación Tecnológica · UTN San Nicolás</p>
          <h1>Soluciones técnicas para empresas y organizaciones</h1>
          <p>Mejorá procesos, capacitá equipos y desarrollá proyectos con especialistas de la Facultad Regional San Nicolás.</p>
          <div class="vinc-hero-actions">
            <a class="vinc-hero-primary" routerLink="/vinculacion" fragment="servicios">Explorar servicios</a>
            <a class="vinc-hero-secondary" routerLink="/vinculacion" fragment="contacto">Contactanos</a>
          </div>
          <utn-search-bar [options]="searchOptions" searchLabel="Buscar servicios o necesidades" />
        </div>
      </section>

      <section class="content vinc-needs" aria-labelledby="vinc-needs-title">
        <div class="section-heading">
          <p class="eyebrow">Orientación rápida</p>
          <h2 id="vinc-needs-title">¿En qué podemos ayudarte?</h2>
          <p>Elegí el desafío que más se acerca a tu consulta.</p>
        </div>
        <div class="vinc-need-grid">
          <a class="vinc-need-link" routerLink="/vinculacion/transformacion-digital">Querés automatizar un proceso</a>
          <a class="vinc-need-link" routerLink="/vinculacion/asistencia-tecnica">Necesitás mejorar procesos o reducir costos</a>
          <a class="vinc-need-link" routerLink="/vinculacion/asesoramiento-tecnico">Buscás diagnóstico y acompañamiento técnico</a>
          <a class="vinc-need-link" routerLink="/vinculacion" fragment="emprendimiento">Tenés una idea y querés convertirla en proyecto</a>
          <a class="vinc-need-link" routerLink="/investigacion">Querés desarrollar un producto o prototipo</a>
          <a class="vinc-need-link" routerLink="/vinculacion/certificacion-de-oficios">Necesitás evaluar competencias de oficio</a>
          <a class="vinc-need-link" routerLink="/lea">Buscás ensayos o mediciones</a>
          <a class="vinc-need-link" routerLink="/vinculacion/capacitaciones-in-company">Querés capacitar a tu equipo</a>
          <a class="vinc-need-link" routerLink="/vinculacion/transicion-energetica-municipal">Municipio o comuna: planificar la transición energética</a>
        </div>
      </section>

      <section class="content vinc-services" id="servicios">
        <div class="section-heading">
          <p class="eyebrow">Servicios y capacidades</p>
          <h2>Encontrá una opción para tu necesidad</h2>
          <p>Explorá las propuestas por el tipo de desafío que querés resolver. Cada opción lleva a su información de detalle.</p>
        </div>

        <div class="service-catalog-controls">
          <label class="service-catalog-search">
            <span>Buscar por servicio, necesidad o especialidad</span>
            <input [(ngModel)]="serviceQuery" type="search" placeholder="Ej.: ensayos, soldadura, automatización" aria-controls="servicios">
          </label>
          <div class="service-category-filters" role="group" aria-label="Filtrar servicios por tipo">
            <button
              *ngFor="let category of filterOptions"
              type="button"
              [class.selected]="selectedCategory === category"
              [attr.aria-pressed]="selectedCategory === category"
              (click)="selectedCategory = category"
            >{{ category }}</button>
          </div>
          <p class="service-catalog-count" aria-live="polite">{{ visibleServiceCount() }} {{ visibleServiceCount() === 1 ? 'servicio encontrado' : 'servicios encontrados' }}</p>
        </div>

        <section class="vinc-service-group" *ngFor="let group of filteredServiceGroups()" [id]="group.id">
          <div class="vinc-group-heading">
            <h3>{{ group.title }}</h3>
            <p>{{ group.description }}</p>
          </div>
          <div class="vinc-service-grid">
            <a class="vinc-service-item" *ngFor="let service of matchingServices(group)" [routerLink]="service.route">
              <span class="vinc-service-kind">{{ service.kind }}</span>
              <img [src]="service.image.startsWith('http') ? service.image : '/vinculacion/assets/' + service.image" [alt]="service.imageAlt" loading="lazy">
              <h4>{{ service.title }}</h4>
              <p>{{ service.text }}</p>
              <span class="vinc-service-link">Ver detalles <span aria-hidden="true">→</span></span>
            </a>
          </div>
        </section>
        <p *ngIf="visibleServiceCount() === 0" class="service-catalog-empty" role="status">
          No encontramos servicios con esos criterios. Probá otra palabra o seleccioná “Todos”.
        </p>

      </section>

      <section class="content vinc-entrepreneurship" id="emprendimiento" aria-labelledby="vinc-entrepreneurship-title">
        <div class="section-heading">
          <p class="eyebrow">Emprendimiento e innovación</p>
          <h2 id="vinc-entrepreneurship-title">Centro de Emprendedores FRSN</h2>
          <p>El Centro de Emprendimiento e Innovación de UTN San Nicolás impulsa espacios para transformar ideas en proyectos y desarrollar soluciones innovadoras en equipo.</p>
        </div>
        <div class="vinc-entrepreneurship-grid">
          <article class="vinc-entrepreneurship-card">
            <span class="vinc-entrepreneurship-kind">Ideas y proyectos</span>
            <h3>Convertir una idea en un proyecto viable</h3>
            <p>Las actividades de validación ayudan a analizar el potencial de una idea, detectar riesgos y dar los primeros pasos para convertirla en un proyecto.</p>
            <p><strong>¿A quiénes está dirigido?</strong> A emprendedores, estudiantes y profesionales.</p>
            <p><strong>¿Cómo se trabaja?</strong> Con herramientas sencillas, ejemplos reales y dinámicas prácticas para evaluar y mejorar cada propuesta.</p>
          </article>
          <article class="vinc-entrepreneurship-card">
            <span class="vinc-entrepreneurship-kind">Innovación colaborativa</span>
            <h3>Resolver desafíos reales en equipo</h3>
            <p>El Rally Latinoamericano de Innovación convoca a estudiantes de distintas carreras a idear soluciones creativas y viables frente a problemas reales con impacto social o ambiental.</p>
            <p>En la edición difundida por UTN FRSN en 2026, los equipos fueron de 4 a 10 integrantes, incluyeron estudiantes de ingeniería y al menos una mujer, y trabajaron durante 28 horas consecutivas.</p>
          </article>
        </div>
        <div class="vinc-entrepreneurship-footer">
          <p>Información basada en actividades difundidas por UTN FRSN entre 2023 y 2026.</p>
          <div class="vinc-entrepreneurship-actions">
            <a class="vinc-entrepreneurship-cta" routerLink="/vinculacion/centro-emprendedores">Conocer el Centro</a>
            <a class="vinc-entrepreneurship-secondary-cta" routerLink="/vinculacion" fragment="contacto">Contactanos</a>
          </div>
        </div>
      </section>

      <section class="content vinc-capabilities" aria-labelledby="vinc-capabilities-title">
        <div class="section-heading">
          <p class="eyebrow">Respaldo académico y técnico</p>
          <h2 id="vinc-capabilities-title">Capacidades por departamento</h2>
          <p>Estas áreas pueden ayudar a identificar por dónde orientar una consulta o proyecto.</p>
        </div>
        <button
          class="vinc-departments-toggle"
          type="button"
          [attr.aria-expanded]="showDepartments"
          aria-controls="vinc-departments-list"
          (click)="showDepartments = !showDepartments"
        >
          {{ showDepartments ? 'Ocultar departamentos' : 'Ver departamentos' }}
          <span class="vinc-special-contacts-chevron" [class.is-expanded]="showDepartments" aria-hidden="true"></span>
        </button>
        <div
          id="vinc-departments-list"
          class="vinc-departments-panel"
          [class.is-open]="showDepartments"
          [attr.aria-hidden]="!showDepartments"
          [attr.inert]="showDepartments ? null : ''"
        >
          <div class="vinc-departments-panel-inner">
            <dl class="vinc-departments">
              <div><dt><a routerLink="/vinculacion/asistencia-tecnica">Ingeniería Industrial <span>Ver servicio</span></a></dt><dd>Mejora continua, simulación, logística y costos.</dd></div>
              <div><dt><a routerLink="/vinculacion/transformacion-digital">Ingeniería Electrónica <span>Ver servicio</span></a></dt><dd>Automatización, electrónica industrial e IoT.</dd></div>
              <div><dt><a routerLink="/vinculacion/asesoramiento-tecnico">Ingeniería Mecánica <span>Ver servicio</span></a></dt><dd>Diseño mecánico, elementos finitos y materiales.</dd></div>
              <div><dt><a routerLink="/vinculacion/transformacion-digital">Ingeniería en Sistemas <span>Ver servicio</span></a></dt><dd>Software, inteligencia artificial, datos y ciberseguridad.</dd></div>
              <div><dt><a routerLink="/vinculacion/laboratorios-y-ensayos">Ingeniería Metalúrgica <span>Ver servicio</span></a></dt><dd>Caracterización y ensayos.</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section class="content vinc-start" aria-labelledby="vinc-start-title">
        <div class="section-heading">
          <p class="eyebrow">Cómo iniciar una consulta</p>
          <h2 id="vinc-start-title">Contanos qué necesitás resolver</h2>
          <p>Para orientar el primer intercambio, podés incluir:</p>
        </div>
        <ul class="vinc-start-list">
          <li>El proceso, producto o equipo involucrado.</li>
          <li>El rubro y la ubicación de la organización.</li>
          <li>El resultado que buscás o la dificultad que encontraste.</li>
        </ul>
      </section>

      <section class="content vinc-contact" id="contacto" aria-labelledby="vinc-contact-title">
        <div class="vinc-contact-info">
          <p class="eyebrow">Contacto institucional</p>
          <h2 id="vinc-contact-title">Consultá a Vinculación e Innovación Tecnológica</h2>
          <p>UTN Facultad Regional San Nicolás<br>Colón 332, San Nicolás de los Arroyos, Buenos Aires</p>
          <p class="vinc-email"><strong>Correo general</strong><br><a href="mailto:vinculacionfrsn@frsn.utn.edu.ar">vinculacionfrsn@frsn.utn.edu.ar</a></p>
          <button class="vinc-copy-button" type="button" (click)="copyEmail()">Copiar dirección</button>
          <p class="vinc-copy-status" aria-live="polite">{{ copyStatus }}</p>
          <section class="vinc-special-contacts">
            <button
              class="vinc-special-contacts-toggle"
              type="button"
              [attr.aria-expanded]="showSpecialContacts"
              aria-controls="vinc-special-contacts-list"
              (click)="showSpecialContacts = !showSpecialContacts"
            >
              Contactos especializados
              <span class="vinc-special-contacts-chevron" [class.is-expanded]="showSpecialContacts" aria-hidden="true"></span>
            </button>
            <div
              id="vinc-special-contacts-list"
              class="vinc-special-contacts-list"
              [class.is-open]="showSpecialContacts"
              [attr.aria-hidden]="!showSpecialContacts"
              [attr.inert]="showSpecialContacts ? null : ''"
            >
              <div class="vinc-special-contacts-list-content">
                <p>Capacitación: <a href="mailto:capacitacionUVT@frsn.utn.edu.ar">capacitacionUVT@frsn.utn.edu.ar</a></p>
                <p>Certificaciones: <a href="mailto:certificacionesfrsn@frsn.utn.edu.ar">certificacionesfrsn@frsn.utn.edu.ar</a></p>
                <p>Auditorías de tanques: <a href="mailto:tanquesFRSN@frsn.utn.edu.ar">tanquesFRSN@frsn.utn.edu.ar</a></p>
              </div>
            </div>
          </section>
        </div>

        <form class="vinc-contact-form" (ngSubmit)="send()">
          <h3>Prepará tu consulta</h3>
          <p>Al continuar, se abrirá tu aplicación de correo con el mensaje listo para revisar y enviar.</p>
          <p *ngIf="serviceContext" class="vinc-context-note">Consulta por: <strong>{{ serviceContext }}</strong></p>
          <label>Nombre<input [(ngModel)]="name" name="name" autocomplete="name" required></label>
          <label>Correo electrónico<input [(ngModel)]="email" name="email" type="email" autocomplete="email" required></label>
          <label>Organización <span>(opcional)</span><input [(ngModel)]="organization" name="organization" autocomplete="organization"></label>
          <label>Consulta<textarea [(ngModel)]="message" name="message" rows="5" required></textarea></label>
          <button class="btn primary" type="submit">Abrir correo con mi consulta</button>
        </form>
      </section>
    </main>
  `
})
export class VinculacionHomeComponent {
  readonly generalEmail = 'vinculacionfrsn@frsn.utn.edu.ar';
  readonly filterOptions = ['Todos', 'Servicios tecnológicos', 'Capacitación', 'Desarrollo e investigación', 'Municipios y energía'];
  serviceQuery = '';
  selectedCategory = 'Todos';
  readonly serviceGroups: VinculationServiceGroup[] = [
    {
      id: 'necesidad-operaciones',
      title: 'Mejorar procesos y resolver desafíos técnicos',
      description: 'Orientación, ingeniería aplicada y auditorías para necesidades operativas concretas.',
      category: 'Servicios tecnológicos',
      services: [
        this.serviceCard('asesoramiento-tecnico', 'Servicio'),
        this.serviceCard('asistencia-tecnica', 'Servicio', undefined, undefined, 'asistencia-tecnica.jpg'),
        this.serviceCard('auditorias-de-tanques', 'Auditoría')
      ]
    },
    {
      id: 'necesidad-capacitacion',
      title: 'Capacitar y certificar equipos',
      description: 'Propuestas para actualizar conocimientos, formar personal y evaluar competencias.',
      category: 'Capacitación',
      services: [
        this.serviceCard('capacitaciones-in-company', 'Capacitación'),
        {
          ...this.serviceCard('capacitacion-in-company', 'Capacitación', undefined, undefined, 'capacitaciones-in-company.jpg'),
          title: 'Capacitaciones a medida'
        },
        this.serviceCard('capacitaciones-abiertas', 'Capacitación'),
        this.serviceCard('certificacion-de-oficios', 'Certificación'),
        this.serviceCard('centro-de-soldadura', 'Centro')
      ]
    },
    {
      id: 'necesidad-desarrollo',
      title: 'Desarrollar, transferir y evaluar soluciones',
      description: 'Centros y capacidades para proyectos, innovación, transformación digital y análisis especializados.',
      category: 'Desarrollo e investigación',
      services: [
        this.serviceCard('citi', 'Centro'),
        {
          slug: 'centro-emprendedores',
          title: 'Centro de Emprendedores FRSN',
          text: 'Conocé sus iniciativas para validar ideas, impulsar proyectos y promover la innovación con impacto.',
          route: '/vinculacion/centro-emprendedores',
          kind: 'Centro',
          image: 'FONDO UTN.jpg',
          imageAlt: 'Edificio de la UTN Facultad Regional San Nicolás'
        },
        this.serviceCard('investigacion-y-desarrollo', 'Desarrollo'),
        this.serviceCard('transformacion-digital', 'Servicio'),
        this.serviceCard('laboratorios-y-ensayos', 'Laboratorio', '/lea')
      ]
    },
    {
      id: 'necesidad-transicion-energetica',
      title: 'Planificar una transición energética local',
      description: 'Propuesta de asistencia técnica para municipios y comunas, con diagnóstico, capacitación y evaluación de energías renovables.',
      category: 'Municipios y energía',
      services: [
        this.serviceCard('transicion-energetica-municipal', 'Propuesta municipal', '/vinculacion/transicion-energetica-municipal')
      ]
    },
  ];
  searchOptions: SearchOption[] = this.serviceGroups.flatMap((group) => group.services.map((service) => ({
    label: service.title,
    route: service.route,
    keywords: [service.title, service.text, group.title, group.description, service.slug.replace(/-/g, ' ')]
  })));
  serviceContext = '';
  name = '';
  email = '';
  organization = '';
  message = '';
  copyStatus = '';
  showSpecialContacts = true;
  showDepartments = true;

  constructor(route: ActivatedRoute) {
    this.serviceContext = route.snapshot.queryParamMap.get('servicio') ?? '';
  }

  private normalizeSearch(value: string): string {
    return value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  matchingServices(group: VinculationServiceGroup): VinculationServiceCard[] {
    const query = this.normalizeSearch(this.serviceQuery);
    return group.services.filter((service) => {
      if (!query) {
        return true;
      }

      const searchableText = this.normalizeSearch([
        service.title,
        service.text,
        service.kind,
        service.slug,
        group.title,
        group.description
      ].join(' '));
      return searchableText.includes(query);
    });
  }

  filteredServiceGroups(): VinculationServiceGroup[] {
    return this.serviceGroups.filter((group) =>
      (this.selectedCategory === 'Todos' || group.category === this.selectedCategory)
      && this.matchingServices(group).length > 0
    );
  }

  visibleServiceCount(): number {
    return this.filteredServiceGroups().reduce((total, group) => total + this.matchingServices(group).length, 0);
  }

  private serviceCard(slug: string, kind: string, routeOverride?: string, textOverride?: string, imageOverride?: string): VinculationServiceCard {
    const service = SERVICES.find((item) => item.slug === slug);
    if (!service) {
      throw new Error(`No existe el servicio ${slug}`);
    }
    return {
      slug,
      title: service.title,
      text: textOverride ?? service.text,
      route: routeOverride ?? (slug === 'investigacion-y-desarrollo' ? '/investigacion' : `/vinculacion/${slug}`),
      kind,
      image: imageOverride ?? (service.image || 'FONDO UTN.jpg'),
      imageAlt: slug === 'transicion-energetica-municipal'
        ? 'Molinos eólicos y paneles solares en un parque de energía renovable'
        : service.image || imageOverride ? service.title : 'Edificio de la UTN Facultad Regional San Nicolás'
    };
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.generalEmail);
      this.copyStatus = 'Dirección copiada.';
    } catch {
      this.copyStatus = 'No se pudo copiar. Podés seleccionar la dirección y copiarla.';
    }
  }

  send(): void {
    const subject = encodeURIComponent(`Consulta${this.serviceContext ? ` por ${this.serviceContext}` : ''} | Vinculación UTN FRSN`);
    const body = encodeURIComponent([
      `Nombre: ${this.name}`,
      `Correo: ${this.email}`,
      `Organización: ${this.organization || 'No especificada'}`,
      `Servicio de interés: ${this.serviceContext || 'A definir'}`,
      '',
      this.message
    ].join('\n'));
    window.location.href = `mailto:${this.generalEmail}?subject=${subject}&body=${body}`;
  }
}