import { Dialog } from '@angular/cdk/dialog';
import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iusers } from 'src/app/shared/model/users';
import { UsersService } from 'src/app/shared/services/users.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrls: ['./user-card.component.scss']
})
export class UserCardComponent implements OnInit {
  userObj!:Iusers

  constructor(private _usersService:UsersService,
    private _activated:ActivatedRoute,
    private _route:Router,
    private _dialog:MatDialog,
    private _snackBar:SnackbarService
  ) { }

  ngOnInit(): void {

    this.singleUser()
  }

  
singleUser(){

  this._activated.paramMap.subscribe(params=>{
    let id = params.get('id')!
    console.log(id);
    //got id
    // now Api call
    if(id){
       this._usersService.fetchUser(id).subscribe({
      next: res=>{
        this.userObj= res 
      },
      error :err=>{
        console.log(err);
        
      }
     })
    }

    })
  }

  onRemove(id:string){
  console.log(id);

  let matCoFig=  new MatDialogConfig()
   matCoFig.disableClose=true
   matCoFig.data=`Are u sure, do u want to remove this user?`,
   matCoFig.width='400px'
  

   let dialogRef = this._dialog.open(GetConfirmComponent,matCoFig);

     dialogRef.afterClosed().subscribe({
      next :res=>{
        if(res){
          this._usersService.removeUser(id).subscribe({
            next: data=>{
            this._snackBar.openSnackBar('user removed successfully!!!!')
            },
            error:err=>{
              console.log(err);
              
            }
          })
        }
      }
     })



 

  }
    



}


  
  
   
  






