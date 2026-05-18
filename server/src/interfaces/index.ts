import { Request } from 'express';

export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Sales User';
}

export interface AuthRequest extends Request {
  user?: IUser;
}
