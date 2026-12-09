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

function identity<T>(value: T): T {
  return value;
}

const result1 = identity("Gaurav");
const result2 = identity(100);

result1.toUpperCase();
result2.toFixed(2);
result1.toFixed(2);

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

const user2: UserWithoutPassword = {
  id: 101,
  name: "Gaurav",
  email: "gaurav@example.com"
};