import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';

import { UsersService } from './users.service'; // import

@Controller('users') //@sfb=> decorater run auto when call .. here /users is parent like /api
export class UsersController {

/**
 
   GET /users
   GET /users/:id
   POST /users
   PATCH  /users/:id
   DELETE /users/:id

 */

   //Order matter alot

    constructor(private readonly userService : UsersService){}

    @Get() // GET /users  => /users or /users?role=vlaue&age=value
    findAll(@Query('role') role ?:'Intern' | 'Admin',
    @Query('age') age?:number
    ){
        return this.userService.findAll(role , age)
    }

      @Get('interns') //GET  => /users/interns
    findInterns(){
        return {}
    }


    @Get(':id') //GET  => users/:id
    findOne(@Param('id') id:string){
    return this.userService.findOne(+id)
    }


    // @Post() //POST  -> /users
    // create(@Body()  users:{}){
    //     return users
    // }

    @Post() // POST -> /users
create(@Body() { name, age,email , role }: { name: string; email : string; age: number; role: string }) {
  return this.userService.create({name , email ,  age , role});
}

    @Patch(':id') //PATCH  => users/:id
    change(@Param('id') id:string ,  @Body() userupdate :{ name: string; email : string; age: number; role: string }){
    return this.userService.update(+id , userupdate);
    }

    @Delete(':id') //PATCH  => users/:id
    delete(@Param('id') id:string){
    return this.userService.delete(+id)
    }



}
