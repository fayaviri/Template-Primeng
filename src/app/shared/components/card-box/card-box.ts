import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-box',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-box.html',
  styleUrl: './card-box.scss'
})
export class CardBoxComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() icon = '';
}
