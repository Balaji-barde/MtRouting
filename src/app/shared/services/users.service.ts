import { Injectable } from '@angular/core';
import { Iusers } from '../model/users';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor() { }

  usersArr: Array<Iusers> = [
    {
      id: 'u101',
      username: 'Arnav',
      fullName: 'Arnav singh',
      email: 'arnav@gmail.com',
      role: 'Admin',
      phone: 9876543210,
      imageUrl: 'https://i.pravatar.cc/150?img=11',
      isActive: true,

    },
    {
      id: 'u102',
      username: 'amitk',
      fullName: 'Amit Kulkarni',
      email: 'amit@gmail.com',
      role: 'Manager',
      phone: 9123456780,
      imageUrl: 'https://i.pravatar.cc/150?img=12',
      isActive: true,

    },
    {
      id: 'u103',
      username: 'riya_p',
      fullName: 'Riya Patil',
      email: 'riya@gmail.com',
      role: 'User',
      phone: 9012345678,
      imageUrl: 'https://i.pravatar.cc/150?img=32',
      isActive: false,

    },
    {
      id: 'u104',
      username: 'kunals',
      fullName: 'Kunal Sharma',
      email: 'kunal@gmail.com',
      role: 'User',
      phone: 9988776655,
      imageUrl: 'https://i.pravatar.cc/150?img=45',
      isActive: true,

    },
    {
      id: 'u105',
      username: 'neham',
      fullName: 'Neha Mehta',
      email: 'neha@gmail.com',
      role: 'Manager',
      phone: 8899776655,
      imageUrl: 'https://i.pravatar.cc/150?img=21',
      isActive: false,

    },
    {
      id: 'u106',
      username: 'rohitp',
      fullName: 'Rohit Patil',
      email: 'rohit@gmail.com',
      role: 'User',
      phone: 9090909090,
      imageUrl: 'https://i.pravatar.cc/150?img=18',
      isActive: true,

    },
    {
      id: 'u107',
      username: 'anjalis',
      fullName: 'Anjali Singh',
      email: 'anjali@gmail.com',
      role: 'User',
      phone: 9812345670,
      imageUrl: 'https://i.pravatar.cc/150?img=25',
      isActive: true,

    },
    {
      id: 'u108',
      username: 'rahuld',
      fullName: 'Rahul Deshmukh',
      email: 'rahul@gmail.com',
      role: 'Manager',
      phone: 9701234567,
      imageUrl: 'https://i.pravatar.cc/150?img=39',
      isActive: false,

    },
    {
      id: 'u109',
      username: 'poojav',
      fullName: 'Pooja Verma',
      email: 'pooja@gmail.com',
      role: 'User',
      phone: 9654321876,
      imageUrl: 'https://i.pravatar.cc/150?img=47',
      isActive: true,

    },
    {
      id: 'u110',
      username: 'vikasc',
      fullName: 'Vikas Chavan',
      email: 'vikas@gmail.com',
      role: 'Admin',
      phone: 9567891234,
      imageUrl: 'https://i.pravatar.cc/150?img=52',
      isActive: true,

    },
  ];

  fetchUser(id: string) {
    let findSingle = this.usersArr.find(t => t.id == id) as Iusers
    return of(findSingle)
  }


  fetchUsers(): Observable<Iusers[]> {
    return of(this.usersArr)
  }


  createUser(user: Iusers) {
    this.usersArr.unshift(user)
    return of(user)
  }


  updateUser(obj: Iusers):Observable<Iusers> {
    let getIndex = this.usersArr.findIndex(t => t.id == obj.id)
    this.usersArr[getIndex] = obj
    return of(obj)
  }

  removeUser(id: string) {
    let getIndex = this.usersArr.findIndex(t => t.id == id)
    this.usersArr.splice(getIndex, 1)
    return of(id)
  }

}
