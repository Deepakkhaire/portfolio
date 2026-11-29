import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.scss',
  templateUrl: './about.html',
})
export class About {
   stats = [
    { number: '3+', label: 'Years of Experience' },
    { number: '15+', label: 'Projects Completed' },
    { number: '10+', label: 'Technologies Used' }
  ];
}
