import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { DatePipe } from '@angular/common';

import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { HttpClientService } from '../../../services/common/http-client-service';

interface CustomerDto {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdDate?: string;
}

@Component({
  selector: 'app-customer',
  imports: [
    DatePipe,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule
  ],
  templateUrl: './customer.html',
  styleUrl: './customer.scss',
})
export class Customer implements OnInit, AfterViewInit {

  displayedColumns: string[] = [
    'customer',
    'email',
    'createdDate'
  ];

  dataSource = new MatTableDataSource<CustomerDto>([]);

  isLoading = false;
  errorMessage = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private httpClientService: HttpClientService) {}
  

  ngOnInit(): void {

    this.dataSource.filterPredicate = (customer, filter) => {
      const text = `${customer.firstName} ${customer.lastName} ${customer.email}`;

      return text.toLowerCase().includes(filter);
    };

    this.dataSource.sortingDataAccessor = (customer, column) => {
      switch (column) {
        case 'customer':
          return `${customer.firstName} ${customer.lastName}`.toLowerCase();

        case 'email':
          return customer.email.toLowerCase();

        case 'createdDate':
          return customer.createdDate || '';

        default:
          return '';
      }
    };

    this.loadCustomers();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadCustomers(): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.httpClientService.get({
      controller: 'users'
    }).subscribe({
      next: (data) => {

        if (!Array.isArray(data)) {
          this.errorMessage = 'Unexpected API response.';
          this.isLoading = false;
          return;
        }

        this.dataSource.data = data as CustomerDto[];
        this.isLoading = false;
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Customers could not be loaded.';
        this.isLoading = false;
      }
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;

    this.dataSource.filter = filterValue.trim().toLowerCase();

    this.dataSource.paginator?.firstPage();
  }

  getInitials(customer: CustomerDto): string {
    return (
      (customer.firstName?.charAt(0) || '') +
      (customer.lastName?.charAt(0) || '')
    ).toUpperCase();
  }
}