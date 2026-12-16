interface User  {
  name: string;
  age: number
}

type admin = {
  role: string
}

// interface UserName{
//   name: string
// }

type status = "admin" | "user" | "pending";

type SuperAdmin = User & admin;

// interface FullUser extends User, UserName, admin {}

// const user:SuperAdmin = {
//   name: "John",
//   age: 30,
//   role: "admin"
// }

// const user2:FullUser = {
//   name: "John",
//   age: 30,
//   role: "admin"
// }

function identity<T>(value: T): T {
  return value;
}

const result1 = identity("Gaurav");
const result2 = identity(100);

result1.toUpperCase();
result2.toFixed(2);
// result1.toFixed(2);

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type PublicUser = Pick<User, "name" | "email">;

type UserWithoutPassword = Omit<User, "password">;

const user1: PublicUser = {
  name: "Gaurav",
  email: "gaurav@example.com"
};

// const user2: UserWithoutPassword = {
//   id: 101,
//   name: "Gaurav",
//   email: "gaurav@example.com"
// };

interface User {
  id: number;
  name: string;
  isActive: boolean;
}

type UserKeys = keyof User;

type UserName = User["name"];
type UserId = User["id"];
type UserValue = User[keyof User];

type Success_msg = {
  status: "success",
  data: string
}

type Error_msg = {
  status: "error",
  error: string
}

type Loading_msg = {
  status: "loading"
}

type ApiResponse = Success_msg | Error_msg | Loading_msg;

function get_ApiResponse(response: ApiResponse) {
  console.log("Response", response);
  
  if (response.status === "success") {
    console.log(response.data);
  }
}

get_ApiResponse({status: "success", data: "Data fetched successfully"})

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function printValue(value: unknown) {
  console.log(isString(value));
  
  if (isString(value)) {
    console.log(value.toUpperCase()); // Valid
  }
}

printValue("gaurav")


const newValue = "gaurav";

console.log(typeof newValue)

let user0: (string | number)[] = ["Gaurav", 25, 21, "swati"];

let user2: [string, number] = ["Gaurav", 25];

console.log(user0);

user2.push(54);
console.log(user2);

type Role = "admin" | "user";

enum UserRole {
  Admin = "admin",
  User = "user"
}

let role1: Role = "admin";
let role2: UserRole = UserRole.Admin;

role1 = "user"; 


interface ApiUser{
  id: number,
  name: string
}

interface ApiRes <T>{
  status: string,
  data: T
}


const resp: ApiRes<ApiUser> = {
  status: "success",
  data: {
    id: 1,
    name: "gaurav"
  }
}

type AllUsers = string[]


const resp0: ApiRes<AllUsers> = {
  status: "success",
  data: ["Gaurav", "swati"]
}


function printSomething<T> (item: T, somethingElse: unknown){
  console.log(typeof item)
}

//generic

type ApiResp<T> = {
  data: T,
  status: number,
  sucess: boolean
}

interface Usr {
  id: number,
  name: string
}


const result: ApiResp<Usr> = {
  data: {
    id: 1,
    name: "gaurav"
  },
  status: 200,
  sucess: true
}
