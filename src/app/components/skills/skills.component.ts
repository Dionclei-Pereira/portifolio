import { Component } from '@angular/core';

interface SoftSkill {
  title: string;
  icon: string;
  description: string;
  color: string;
}

@Component({
  selector: 'app-skills',
  standalone: false,
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  images: string[] = [
    'Java',
    'Spring',
    'Angular',
    'TypeScript',
    'Bootstrap',
    'RabbitMQ',
    'PHP.svg',
    'Laravel.svg',
    'AWS.svg'
  ]

  softSkills: SoftSkill[] = [
    {
      title: 'Teamwork',
      icon: 'people-fill',
      description: 'I collaborate with the team to reach shared goals and keep the environment positive.',
      color: 'success'
    },
    {
      title: 'Communication',
      icon: 'chat-dots-fill',
      description: 'I communicate clearly in writing and speaking, adapting to each audience.',
      color: 'info'
    },
    {
      title: 'Problem-Solving',
      icon: 'lightbulb-fill',
      description: 'I approach challenges logically and creatively to find efficient solutions.',
      color: 'danger'
    },
    {
      title: 'Proactive',
      icon: 'rocket-takeoff-fill',
      description: 'I take initiative and look for opportunities to add value without waiting to be asked.',
      color: 'warning'
    },
    {
      title: 'Adaptability',
      icon: 'arrow-repeat',
      description: 'I adapt quickly to new environments, tools and technologies.',
      color: 'secondary'
    },
    {
      title: 'Time Management',
      icon: 'clock-fill',
      description: 'I organize tasks and prioritize deadlines to deliver quality work on time.',
      color: 'primary'
    }
  ]

  srcFor(img: string): string {
    return img.endsWith('.svg')
      ? `assets/images/${img}`
      : `assets/images/${img}.png`;
  }
}
