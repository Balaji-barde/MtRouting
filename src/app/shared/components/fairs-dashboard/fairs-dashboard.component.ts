import { Component, OnInit } from '@angular/core';
import { FairsService } from '../../services/fairs.service';
import { Observable } from 'rxjs';
import { Ifair } from '../../model/fairs';

@Component({
  selector: 'app-fairs-dashboard',
  templateUrl: './fairs-dashboard.component.html',
  styleUrls: ['./fairs-dashboard.component.scss'],
})
export class FairsDashboardComponent implements OnInit {
  fairsArr: Array<Ifair> = [];
  constructor(private _fiarsService: FairsService) {}

  ngOnInit(): void {
    this. getFairs()
  }

trackByUsingId(index:number, fair:Ifair):string{
return fair.fairId
}

  getFairs() {
    this._fiarsService.fetchFairs().subscribe({
      next: (res) => {
        this.fairsArr = res;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
