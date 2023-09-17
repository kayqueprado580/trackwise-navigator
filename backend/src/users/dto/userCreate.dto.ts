import { User } from '../entities/user.entity';
import { IsNotEmpty, Length, IsEmail, Matches } from 'class-validator';

export class UserCreateDTO extends User {
    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsNotEmpty()
    @Length(3, 10)
    name: string;

    @IsNotEmpty()
    @Length(3, 10)
    username: string;

    @IsNotEmpty()
    @Length(4, 20)
    @Matches(/^(?=.*\d)(?=.*[a-z]).{4,}$/, 
    { message: 'Password must be at least 4 characters long and include at least one lowercase letter and one numeric digit.' }
    )
    password: string;
    
    typeUser?: string;
    clientId?: number;
}


