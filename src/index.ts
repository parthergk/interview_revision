interface User  {
  name: string;
  age: number
}

type admin = {
  role: string
}

interface UserName{
  name: string
}

type status = "admin" | "user" | "pending";

type SuperAdmin = User & admin;

interface FullUser extends User, UserName, admin {}

const user:SuperAdmin = {
  name: "John",
  age: 30,
  role: "admin"
}

const user2:FullUser = {
  name: "John",
  age: 30,
  role: "admin"
}
