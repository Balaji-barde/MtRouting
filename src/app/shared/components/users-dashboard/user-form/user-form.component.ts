import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iusers } from 'src/app/shared/model/users';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';
import { UsersService } from 'src/app/shared/services/users.service';
import { UuidService } from 'src/app/shared/services/uuid.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss'],
})
export class UserFormComponent implements OnInit {
  @ViewChild('userFrom') userFromRef!: NgForm;
  EditId!: string
  isInEditMode: boolean = false
  constructor(
    private _uuidService: UuidService,
    private _userService: UsersService,
    private _route: Router,
    private _activated: ActivatedRoute,
    private _snackBar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.OnPatch()
   }

  addUser() {
    if (this.userFromRef.valid) {
      let userObj: Iusers = {
        ...this.userFromRef.value,
        id: this._uuidService.Uuid(),
      };
      this._userService.createUser(userObj).subscribe({
        next: (res) => {
          console.log(res);
          this._snackBar.openSnackBar('User added successfully!!!!')
          this._route.navigate(['/users'])
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }

  OnPatch() {
    this._activated.paramMap.subscribe(param => {
      this.EditId = param.get('id')!
      if (this.EditId) {
        //api call
        this.isInEditMode=true
        this._userService.fetchUser(this.EditId).subscribe({
          next: data => {
            setTimeout(() => {
              this.userFromRef.form.patchValue(data)
            }, 0);
          }
        })

      }
    })
  }


  onUpdate(){
    let updated_Obj:Iusers={...this.userFromRef.value,id:this.EditId}
    this._userService.updateUser(updated_Obj).subscribe({
      next:res=>{
    this._snackBar.openSnackBar('user updated successfully!!!!!')  
this.isInEditMode=false
this._route.navigate(['/users'])
      },
      error:err=>{
        console.log(err);
        
      }
     
    })
  
  }
}
