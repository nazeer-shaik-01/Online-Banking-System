import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-user-withdraw',
  templateUrl: './user-withdraw.component.html',
  styleUrls: ['./user-withdraw.component.css']
})
export class UserWithdrawComponent implements OnInit {

  employee: any;
  id: any;
  isDisabled: boolean = true; 

  constructor(private router: Router , private activatedRoute: ActivatedRoute , private employeService: EmployeeService) { }

  // ngOnInit(): void {
  //   this.id = this.activatedRoute.snapshot.params['id'];

  //   this.employeeService.getEmployeeById(this.id).subscribe(data => {
  //     this.employee = data;
  //   }, error => console.log(error));
  // }
  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      this.id = params['id'];
      this.employeService.getEmployeeById(this.id).subscribe(data => {
        this.employee = data;
      });
    });
  }

  onSubmit(){
    this.employeService.updateEmployeeWithdraw(this.id, this.employee).subscribe( data =>{
      this.goToEmployeeList();
    }
    , error => console.log(error));
  }

  goToEmployeeList(){
    this.router.navigate(['/employees']);
  }

}
