import { Component, OnInit } from '@angular/core';
import { itodo } from '../../model/post';
import { TodoService } from '../../services/todo.service';
import { SnackbarService } from '../../services/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconformComponent } from '../getconform/getconform.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
TodoArr:Array<itodo>=[]
  constructor(private _todoservice : TodoService,
    private _snackbar : SnackbarService,
    private _matdailog : MatDialog
  ) { }

  ngOnInit(): void {
    this._todoservice.fetchtodo()
    .subscribe({
      next:data => {
        this.TodoArr=data
      },
      error:err=> {
        console.log(err);
        
      }
    })
  }

  trackbytodo(index :number, todo:itodo){
    return todo.TodoId
  }

  onremove(todoid:string){
    let config=new MatDialogConfig()
    config.disableClose=true
    config.width='400px'
    config.data=`ARE YOU SURE DELETE DATA DB`
    let matref=this._matdailog.open(GetconformComponent, config)
    matref.afterClosed()
    .subscribe({
      next:isconform => {
        if(isconform){
          this._todoservice.removedtodo(todoid)
   .subscribe({
    next:data=> {
      this._snackbar.opensnackbar(data.msg)
    },
    error:err=> {
       this._snackbar.opensnackbar(err.msg)
    }
   })
        }
      }
    })
  
  }


  oneditodo(edittodo:itodo){
    this._todoservice.editpatchvalue(edittodo)
  }
}
