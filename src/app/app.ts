import { Component, HostListener } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

interface Project {
  name: string;
  category: string;
  objective: string;
  type: string;
  technologies: string;
  features: string[];
  repository: string;
  liveUrl?: string;
}

const PROJECTS: Project[] = [
  {
    name: 'EnHorario',
    category: 'Flutter · Spring Boot · En equipo',
    objective: 'Consultar tiempos de espera en establecimientos y gestionar turnos. Mi aporte: backend, base de datos, despliegue y funciones principales en Flutter.',
    type: 'App móvil con API REST.',
    technologies: 'Flutter, Dart, Spring Boot, PostgreSQL, Docker y Railway.',
    features: ['Mapa y ubicación', 'Solicitud de turnos', 'Estimación del tiempo de espera', 'Favoritos'],
    repository: 'https://github.com/ProyectoEnHorario'
  },
  {
    name: 'Chatbot en español',
    category: 'Python · Procesamiento de lenguaje natural',
    objective: 'Reducir la gestión manual de correo y calendario.',
    type: 'Asistente con clasificador de intenciones.',
    technologies: 'Python, spaCy, NLTK, Gmail/IMAP, Google Calendar API y OAuth.',
    features: ['Clasificación de 11 categorías de intención', '7 acciones de correo', '4 acciones de calendario'],
    repository: 'https://github.com/Santiago-Ospina-Gonzalez/ChatBot'
  },
  {
    name: 'OvaHub',
    category: 'Angular · Educación',
    objective: 'Ofrecer objetos virtuales de aprendizaje con ejercicios interactivos.',
    type: 'Plataforma web.',
    technologies: 'Angular, TypeScript, HTML y CSS.',
    features: ['Análisis Numérico', 'Matemáticas Discretas', 'Costos y Presupuestos', 'Ejercicios interactivos de cálculo'],
    repository: 'https://github.com/Santiago-Ospina-Gonzalez/ova-hub'
  },
  {
    name: 'Catálogo modular con Angular',
    category: 'Angular · Arquitectura modular',
    objective: 'Practicar la organización de una aplicación Angular por módulos, componentes, servicios e interfaces tipadas.',
    type: 'Aplicación web frontend con módulos lazy-loaded.',
    technologies: 'Angular 20, TypeScript, SCSS, RxJS, Jest y Compodoc.',
    features: ['Módulos de home, games, courses y movies', 'Servicios e interfaces tipadas', 'Consumo de la API pública FreeToGame', 'Rutas lazy-loaded y documentación con Compodoc'],
    repository: 'https://github.com/Santiago-Ospina-Gonzalez/Uceva-Angular-Taller-Modularidad',
    liveUrl: 'https://santiago-ospina-gonzalez.github.io/Uceva-Angular-Taller-Modularidad/'
  },
  {
    name: 'Arquitectura cliente-servidor',
    category: 'Angular · NodeJS · Client-Server',
    objective: 'Practicar una arquitectura cliente-servidor integrando una interfaz Angular con un backend NodeJS.',
    type: 'Aplicación web Angular con API REST NodeJS.',
    technologies: 'Angular 20, TypeScript, NodeJS, Express, Bootstrap, Jest y GitHub Actions.',
    features: ['Gestión de usuarios, productos, libros, música y vuelos', 'Tablas y componentes reutilizables', 'Pruebas unitarias con Jest', 'Cliente publicado en GitHub Pages y backend ejecutable localmente'],
    repository: 'https://github.com/Santiago-Ospina-Gonzalez/Uceva-Angular-NodeJS-Taller-Client-Server',
    liveUrl: 'https://santiago-ospina-gonzalez.github.io/Uceva-Angular-NodeJS-Taller-Client-Server/'
  }
];

@Component({
  selector: 'app-root',
  imports: [NgFor, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly currentYear = new Date().getFullYear();
  protected readonly projects = PROJECTS;
  protected retroMode = false;
  protected activeWindow: 'sobre-mi' | 'proyectos' | 'contacto' | null = null;
  protected selectedProject: Project | null = null;

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeWindow();
  }

  protected toggleDesign(): void {
    this.retroMode = !this.retroMode;
    this.activeWindow = null;
    this.selectedProject = null;
  }

  protected openWindow(window: 'sobre-mi' | 'proyectos' | 'contacto'): void {
    this.activeWindow = window;
    this.selectedProject = null;
  }

  protected closeWindow(): void {
    this.activeWindow = null;
    this.selectedProject = null;
  }

  protected openProject(project: Project): void {
    this.selectedProject = project;
    this.activeWindow = 'proyectos';
  }
}
