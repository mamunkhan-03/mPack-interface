import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { EmployeeComponent } from "./employee/employee"; // <-- component
import { Test } from './test/test';                      // <-- component

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ EmployeeComponent], // <-- no interface here
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mPack-interface');
}
