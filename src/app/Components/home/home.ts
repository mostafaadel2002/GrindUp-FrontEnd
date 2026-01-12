import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface Quote {
  text: string;
  author: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class HomeComponent implements OnInit {
  isMenuOpen = false;
  scrolled = false;

  features: Feature[] = [
    {
      icon: 'trending_up',
      title: 'Track Progress',
      description:
        'Monitor your strength gains and workout consistency with detailed analytics',
    },
    {
      icon: 'track_changes',
      title: 'Set Goals',
      description:
        'Define personal fitness targets and achieve them with guided workout plans',
    },
    {
      icon: 'calendar_today',
      title: 'Schedule Workouts',
      description: 'Plan your training sessions and never miss a workout day',
    },
  ];

  quotes: Quote[] = [
    { text: 'No pain, no gain', author: '- Fitness Wisdom' },
    { text: 'Stronger every day', author: '- Your Journey' },
    { text: 'Train like a beast', author: '- Champion Mindset' },
  ];

  constructor() {}

  ngOnInit(): void {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.scrolled = window.scrollY > 20;
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    this.isMenuOpen = false;
  }
}
