import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Company {
  name: string;
  info: string;
  logoType: 'google' | 'microsoft' | 'amazon' | 'tcs' | 'infosys' | 'accenture' | 'capgemini' | 'wipro';
  hoverBorder: string;
}

@Component({
  selector: 'app-companies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './companies.html',
  styleUrl: './companies.css',
})
export class Companies {
  companies: Company[] = [
    {
      name: 'Google',
      info: '750+ Practice Cases',
      logoType: 'google',
      hoverBorder: 'hover:border-red-500/30 group-hover:text-red-400'
    },
    {
      name: 'Microsoft',
      info: '520+ Practice Cases',
      logoType: 'microsoft',
      hoverBorder: 'hover:border-blue-500/30 group-hover:text-blue-400'
    },
    {
      name: 'Amazon',
      info: '680+ Practice Cases',
      logoType: 'amazon',
      hoverBorder: 'hover:border-amber-500/30 group-hover:text-amber-400'
    },
    {
      name: 'Accenture',
      info: '420+ Practice Cases',
      logoType: 'accenture',
      hoverBorder: 'hover:border-purple-500/30 group-hover:text-purple-400'
    },
    {
      name: 'TCS',
      info: '400+ Practice Cases',
      logoType: 'tcs',
      hoverBorder: 'hover:border-blue-400/30 group-hover:text-blue-300'
    },
    {
      name: 'Infosys',
      info: '380+ Practice Cases',
      logoType: 'infosys',
      hoverBorder: 'hover:border-sky-500/30 group-hover:text-sky-400'
    },
    {
      name: 'Capgemini',
      info: '350+ Practice Cases',
      logoType: 'capgemini',
      hoverBorder: 'hover:border-blue-600/30 group-hover:text-blue-500'
    },
    {
      name: 'Wipro',
      info: '320+ Practice Cases',
      logoType: 'wipro',
      hoverBorder: 'hover:border-pink-500/30 group-hover:text-pink-400'
    }
  ];
}
