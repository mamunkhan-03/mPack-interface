import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService, Employee } from '../services/employee'

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class EmployeeComponent implements OnInit {
  employees: Employee[] = [];
  showForm = false;
  loading = false;
  errorMessage = '';
  successMessage = '';

  newEmployee: Employee = {
    name: '',
    email: '',
    designation: '',
    department: '',
    division: '',
    mobile: '',
    salary: 0,
    address: '',
    bloodGroup: ''
  };

  bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  constructor(
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('Component initialized, loading employees...');
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading = true;
    this.errorMessage = '';
    
    console.log('🔍 Fetching employees from API...');
    
    this.employeeService.getAllEmployees().subscribe({
      next: (data) => {
        console.log('✅ Raw data received:', data);
        console.log('✅ Data type:', typeof data);
        console.log('✅ Is Array?:', Array.isArray(data));
        console.log('✅ Data length:', data?.length);
        
        this.employees = data || [];
        this.loading = false;
        
        console.log('✅ Employees array assigned:', this.employees);
        console.log('✅ Loading set to false');
        
        // Force change detection
        this.cdr.detectChanges();
        console.log('🔄 Change detection triggered');
      },
      error: (error) => {
        console.error('❌ Error loading employees:', error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
        
        if (error.status === 0) {
          this.errorMessage = '🔴 CORS Error: Cannot connect to backend. Check Spring Boot CORS configuration.';
        } else {
          this.errorMessage = `Failed to load employees. Error: ${error.status}`;
        }
        
        this.loading = false;
      },
      complete: () => {
        console.log('🎉 Employee loading complete. Total employees:', this.employees.length);
      }
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    this.clearMessages();
  }

  onSubmit(): void {
    this.loading = true;
    this.clearMessages();

    console.log('Submitting new employee:', this.newEmployee);

    this.employeeService.createEmployee(this.newEmployee).subscribe({
      next: (response) => {
        console.log('✅ Employee created successfully:', response);
        this.successMessage = 'Employee added successfully!';
        this.loadEmployees();
        this.resetForm();
        this.loading = false;
        this.cdr.detectChanges();
        setTimeout(() => this.clearMessages(), 3000);
      },
      error: (error) => {
        console.error('❌ Error creating employee:', error);
        this.errorMessage = 'Failed to add employee. Please check your input.';
        this.loading = false;
      }
    });
  }

  resetForm(): void {
    this.newEmployee = {
      name: '',
      email: '',
      designation: '',
      department: '',
      division: '',
      mobile: '',
      salary: 0,
      address: '',
      bloodGroup: ''
    };
    this.showForm = false;
  }

  clearMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
  }
}