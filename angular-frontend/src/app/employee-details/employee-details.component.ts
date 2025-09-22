import { Component, OnInit } from '@angular/core';
import { Employee } from '../employee';
import { Router } from '@angular/router';
import { EmployeeService } from '../employee.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee-details',
  templateUrl: './employee-details.component.html',
  styleUrls: ['./employee-details.component.css']
})
export class EmployeeDetailsComponent implements OnInit {

  id: number
  employee: Employee
  constructor(private route: Router, private employeService: EmployeeService ,private activatedRoute: ActivatedRoute) { }

  // ngOnInit(): void {
  //   this.employee = new Employee();
  //   this.employeService.getEmployeeById(this.id).subscribe( data => {
  //     this.employee = data;
  //   });
  // }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      this.id = params['id'];
      this.employeService.getEmployeeById(this.id).subscribe(data => {
        this.employee = data;
      });
    });
  }

  redirectToDepositPage(id: number){
    this.route.navigate(['user-deposit', id]);
  }

  redirectToWithDrawPage(id: number){
    this.route.navigate(['user-withdraw', id]);
  }

}
