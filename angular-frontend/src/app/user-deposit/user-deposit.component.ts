import { Component, OnInit } from '@angular/core';
import { Router ,ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-user-deposit',
  templateUrl: './user-deposit.component.html',
  styleUrls: ['./user-deposit.component.css']
})
export class UserDepositComponent implements OnInit {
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
    this.employeService.updateEmployee(this.id, this.employee).subscribe( data =>{
      this.goToEmployeeList();
    }
    , error => console.log(error));
  }

  goToEmployeeList(){
    this.router.navigate(['/employees']);
  }

}
