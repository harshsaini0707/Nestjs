import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', age: 24 , role:"hello" },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', age: 30 , role:"hello" },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', age: 27 , role:"hello"},
    { id: 4, name: 'Diana Prince', email: 'diana@example.com', age: 29 , role:"hello"},
    { id: 5, name: 'Ethan Clark', email: 'ethan@example.com', age: 35 , role:"hello" },
  ];

  findAll(role?:string ,  age?:number){
    let res =  this.users

    if(role){
        res = res.filter(ele => ele.role === role)
    }

    if(age){
        res =  res.filter(ele => ele.age ===  age)
    }
    return res;
  }

  findOne(id:number){
    const user = this.users.filter(ele => ele.id === id);
    return user;
  }

  create(user: { name: string ,email:string ,   age: number ,  role: string }){
    const usersByHighestId = [...this.users].sort((a,b)=>b.id - a.id);

    const newUser = {
        id: usersByHighestId[0].id +1,
        ...user
    }

    this.users.push(newUser);

    return newUser

  }

  update(id:number ,  updatedUser : { name: string ,email:string ,   age: number ,  role: string }){
     return updatedUser
  }

  delete(id:number){
    return id
  }
}
