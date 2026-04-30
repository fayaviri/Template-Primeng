import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardPageComponent {
  readonly mailRows = [
    {
      sender: 'Brook Simmons',
      subject: 'Important Account Update',
      preview: "Dear customer, we've made updates to your account preferences.",
      tag: 'Security',
      time: '3:24 PM'
    },
    {
      sender: 'Dianne Russell',
      subject: 'Weekly Project Update',
      preview: 'Hi team, attached is the weekly project summary and pending tasks.',
      tag: 'Update',
      time: '11:24 AM'
    },
    {
      sender: 'Amy Elsner',
      subject: 'Urgent: Security Alert',
      preview: 'Please review the incident checklist for this morning.',
      tag: 'Security',
      time: '9:24 AM'
    },
    {
      sender: 'Jacob Jones',
      subject: 'Exclusive Offer Inside',
      preview: 'Greetings, check the latest bundle prepared for your department.',
      tag: 'Marketing',
      time: 'Jan 21'
    },
    {
      sender: 'Cameron Watson',
      subject: 'Employee Appreciation Event',
      preview: 'Hello team, confirm your attendance for Friday.',
      tag: 'HR',
      time: 'Jan 15'
    },
    {
      sender: 'Guy Hawkins',
      subject: 'Early Bird Registration Open',
      preview: 'Attend the internal workshop with priority slots this month.',
      tag: 'Events',
      time: 'Jan 11'
    },
    {
      sender: 'Annette Black',
      subject: 'Upcoming System Maintenance Notice',
      preview: 'Dear valued customer, services will enter maintenance at midnight.',
      tag: 'Infra',
      time: 'Jan 8'
    },
    {
      sender: 'Darrell Steward',
      subject: 'Special Discounts for VIP Customers',
      preview: 'Hello Darrell, discover the new campaign assets for review.',
      tag: 'Discount',
      time: 'Jan 4'
    }
  ];
}
