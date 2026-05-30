import { Injectable } from '@angular/core';
import { ires, itodo } from '../model/post';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  private edittodo$: Subject<itodo> = new Subject<itodo>()

   editobservable = this.edittodo$ as Observable<itodo>


  TodoArr: Array<itodo> = [
    {
      TodoItem: 'Dell',
      TodoId: '234'
    },
    {
      TodoItem: 'HP',
      TodoId: '2354'
    },
    {
      TodoItem: 'ASUS vivoBook',
      TodoId: '2354'
    }


  ]
  constructor() { }


  editpatchvalue(editodos: itodo) {
    this.edittodo$.next(editodos)
  }

  fetchtodo(): Observable<Array<itodo>> {
    return of(this.TodoArr)
  }

  todoAdd(todo: itodo): Observable<ires<itodo>> {
    this.TodoArr.push(todo)
    return of({
      msg: `Todo Item ${todo.TodoItem} Added succefully `,
      data: todo
    })
  }

  removedtodo(todoid: string): Observable<ires<itodo>> {
    let getindex = this.TodoArr.findIndex(t => (t.TodoId === todoid))
    let remove = this.TodoArr.splice(getindex, 1)
    return of({
      msg: `Todo  Item ${remove[0].TodoId} is removed succefully`,
      data: remove[0]
    })
  }


  todoupdate(updatetodo:itodo):Observable<ires<itodo>>{
    let getindex=this.TodoArr.findIndex(t => (t.TodoId===updatetodo.TodoId))
    this.TodoArr[getindex]=updatetodo
    return of({
      msg:`Todo is ${updatetodo.TodoItem} a updated succefully `,
      data:updatetodo
    })
  }
}
