import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly services = [
    'Technical support and troubleshooting',
    'Website setup and small business web updates',
    'Device setup, networking, and software installs',
    'Ongoing freelance IT help for teams and individuals'
  ];

  readonly workflow = [
    'Understand the issue or project scope',
    'Recommend a practical solution and timeline',
    'Implement cleanly with clear communication'
  ];
}
