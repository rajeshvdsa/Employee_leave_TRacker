import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ApiResponseModel, EmployeeModel } from '../../Models/Employee.mode';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee',
  imports: [FormsModule, CommonModule],
  templateUrl: './employee.html',
  styleUrl: './employee.scss',
  //changeDetection: ChangeDetectionStrategy.OnPush
})
export class Employee implements OnInit {

  employeeObj: EmployeeModel = new EmployeeModel();
  employeeList: EmployeeModel[] = [];
  http = inject(HttpClient);


  paginatedEmployees: any[] = [];
  totalPages: number = 0;
  pageSize: number = 8;
  currentPage: number = 1;
  pages: number[] = [];
  startItem = 0;
  endItem = 0;

  ngOnInit(): void {
    this.getAllEmployees();
  }

  getAllEmployees() {
    this.http.get<EmployeeModel[]>("https://api.freeprojectapi.com/api/LeaveTracker/getAllEmployee").subscribe(
      {
        next: (res: EmployeeModel[]) => {
          this.employeeList = res;
          console.log(res + "Result");
          this.setPagination();
        },
        error: (err: any) => {
          console.log(err);
        }
      })
  }

  onSaveEmployee() {
    debugger;
    this.http.post<ApiResponseModel>("https://api.freeprojectapi.com/api/LeaveTracker/CreateNewEmployee", this.employeeObj).subscribe({
      next: ((response: ApiResponseModel) => {
        debugger;
        alert(response.message)
        this.getAllEmployees();
      }),
      error: (err: any) => {
        debugger;
        alert(err.error.message)
      }
    })
  }

  //setting pagination for employees table
  setPagination() {
    this.totalPages = Math.ceil(this.employeeList.length / this.pageSize);
    this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    this.updatePageData();
  }

  updatePageData() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedEmployees = this.employeeList.slice(startIndex, endIndex);
    this.startItem = startIndex + 1;
    this.endItem = Math.min(endIndex, this.employeeList.length);
  }

  goToPage(page: number) {
    this.currentPage = page;
    this.updatePageData()
  }

  nextPage()
  {
    if(this.currentPage < this.totalPages)
    {
      this.currentPage++;
      this.updatePageData();
    }
  }

  prevPage()
  {
    if(this.currentPage> 1)
    {
      this.currentPage --;
      this.updatePageData();
    }
  }

}
