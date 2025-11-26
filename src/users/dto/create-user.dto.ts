import { IsEmail, IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'Name',
    example: 'user',
    required: true,
    minLength: 2,
  })
  @IsString()
  @IsNotEmpty({ message: 'نام الزامی است' })
  name: string;

  @ApiProperty({
    description: 'ایمیل کاربر (باید یکتا باشد)',
    example: 'ali@example.com',
    format: 'email',
  })
  @IsEmail({}, { message: 'ایمیل معتبر نیست' })
  @IsNotEmpty({ message: 'ایمیل الزامی است' })
  email: string;
}
