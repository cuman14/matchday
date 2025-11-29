import { Component } from '@angular/core';

@Component({
  selector: 'app-logo',
  standalone: true,
  template: `
    <svg
      class="h-24 w-24"
      fill="none"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="50"
        cy="50"
        fill="url(#paint0_linear)"
        r="45"
        stroke="#2563eb"
        stroke-width="2"
      ></circle>
      <path
        d="M78.3333 30L38.3333 70L25 56.6667"
        stroke="url(#paint1_linear)"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="12"
      ></path>
      <path
        d="M49.9999 20.8333L41.6666 33.3333L29.1666 33.3333L29.1666 45.8333L41.6666 54.1667L49.9999 66.6667L58.3333 54.1667L70.8333 45.8333L70.8333 33.3333L58.3333 33.3333L49.9999 20.8333Z"
        fill="white"
        fill-opacity="0.1"
      ></path>
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="paint0_linear"
          x1="50"
          x2="50"
          y1="5"
          y2="95"
        >
          <stop stop-color="#3b82f6"></stop>
          <stop offset="1" stop-color="#2563eb"></stop>
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="paint1_linear"
          x1="51.6667"
          x2="51.6667"
          y1="30"
          y2="70"
        >
          <stop stop-color="white"></stop>
          <stop offset="1" stop-color="#dbeafe"></stop>
        </linearGradient>
      </defs>
    </svg>
  `,
})
export class LogoComponent {}
