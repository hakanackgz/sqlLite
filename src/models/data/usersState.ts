interface User{
id:number,
name:string,
surname:string,
phone:number,
email:string,
location:string
}

interface UserState{
users:User[]
}

export type {User,UserState}