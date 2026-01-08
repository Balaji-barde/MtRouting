import { IfStmt } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Ifair } from 'src/app/shared/model/fairs';
import { FairsService } from 'src/app/shared/services/fairs.service';

@Component({
  selector: 'app-fair-card',
  templateUrl: './fair-card.component.html',
  styleUrls: ['./fair-card.component.scss']
})
export class FairCardComponent implements OnInit {
  fairObj!: Ifair
  constructor(private _activated: ActivatedRoute,
    private _route: Router,
    private _fairsService: FairsService
  ) { }

  ngOnInit(): void {

    this.singleFair()
  }


  singleFair() {
    this._activated.paramMap.subscribe(param => {
      let id = param.get('id')!
      if (id) {
        this._fairsService.fetchFair(id).subscribe({
          next: res => {
            if (res) {
              this.fairObj = res
            }
          },
          error: err => {
            console.log(err);

          }

        })
      }

    })
  }
}
