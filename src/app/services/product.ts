import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../Interface/client';

@Injectable({
  providedIn: 'root',
})
export class Product {
  constructor(private http:HttpClient){}

  getProductList():Observable<User[]>{
    const url="http://localhost:3000/users";
    return this.http.get<User[]>(url)
  }

  saveUsers(user:User):Observable<User>{
    const url="http://localhost:3000/users";
    return this.http.post<User>(url,user)
  }

  deleteUser(id:string):Observable<User>{
    const url="http://localhost:3000/users";
    return this.http.delete<User>(url+"/"+id)
  }

  getSelectedUser(id:string):Observable<User>{
    const url="http://localhost:3000/users";
    return this.http.get<User>(url+"/"+id)
  }

  updateUser(user:User):Observable<User>{
    const url="http://localhost:3000/users";
    return this.http.put<User>(url+"/"+user.id,user)
  }
  
  
}
