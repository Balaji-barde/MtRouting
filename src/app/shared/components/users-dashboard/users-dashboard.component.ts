import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { Iusers } from '../../model/users';

@Component({
  selector: 'app-users-dashboard',
  templateUrl: './users-dashboard.component.html',
  styleUrls: ['./users-dashboard.component.scss']
})
export class UsersDashboardComponent implements OnInit {
  usersArr: Array<Iusers> = []
  constructor(private _usersService: UsersService) { }

  ngOnInit(): void {
    this.getAllData()
  }

  trackByUsingId(_index: number, user: Iusers): string {
    return user.id
  }


  getAllData() {
    this._usersService.fetchUsers().subscribe({
      next: res => {
        this.usersArr = res
      },
      error: err => {
        console.log(err);

      }
    })
  }





}
