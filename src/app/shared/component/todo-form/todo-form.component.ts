
import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { itodo } from '../../model/post';
import { TodoService } from '../../services/todo.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  @ViewChild('todoform') todoform!: NgForm
  isineditmode: boolean = false
  editobj!:itodo
  constructor(private _todoservice :TodoService,
    private _snackbar :SnackbarService
  ) { }

  ngOnInit(): void {
    this._todoservice.editobservable
    .subscribe({
      next:data => {
        this.todoform.form.patchValue(data)
        this.isineditmode=true
     this.editobj=data

      },
      error:err=> {
      
        console.log(err);
        
      }
    })
  }


  onupdate(){
    if(this.todoform.valid){
      let new_todoupdate:itodo={
        ...this.todoform.value,
        TodoId:this.editobj.TodoId
      }
      this._todoservice.todoupdate(new_todoupdate)
      .subscribe({
        next:data=> {
          this._snackbar.opensnackbar(data.msg)
          this.isineditmode=false
          this.todoform.reset()
        },
        error:err => {
           this._snackbar.opensnackbar(err.msg)
        }
      })
    }
  }

  onsubmit() {
    if (this.todoform.valid) {
      let newtodo: itodo = {
        ...this.todoform.value,
        TodoId: Date.now().toString()
      }
      this._todoservice.todoAdd(newtodo)
      .subscribe({
        next:data=> {
this._snackbar.opensnackbar(data.msg)
this.todoform.reset()
        },
        error:err=> {
this._snackbar.opensnackbar(err.msg)

        }
      })

    }
  }

}
