import { ChangeDetectorRef, Component } from '@angular/core';
import { Apiservice } from '../apiservice';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-singleview-list',
  imports: [],
  templateUrl: './singleview-list.html',
  styleUrl: './singleview-list.css',
})
export class SingleviewList {
// declare an array
  singleproduct:any=[];
//  create constructor  and intialize apiservice
  constructor(private route:ActivatedRoute,private apiservice:Apiservice,private cdr:ChangeDetectorRef){}
  //create ngOnInit function 
  ngOnInit(){
    const  productid=this.route.snapshot.paramMap.get('titileid');

    if(productid)
      {
        this.apiservice.getsingleProduct(productid).subscribe((data:any)=>
          {
            this.singleproduct=data;
            console.log(data);
            
            
            this.cdr.detectChanges();
          });
      }
    }
  }
