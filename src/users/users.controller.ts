import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { User } from './schemas/user.schema';

@ApiTags('کاربران') // این باعث میشه یه گروه خوشگل تو Swagger ببینی
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'ایجاد کاربر جدید' })
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({
    status: 201,
    description: 'کاربر با موفقیت ایجاد شد',
    type: User,
  })
  @ApiResponse({ status: 400, description: 'داده‌های ورودی نامعتبر' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'دریافت لیست همه کاربران' })
  @ApiResponse({ status: 200, description: 'لیست کاربران', type: [User] })
  @ApiOperation({ summary: 'دریافت لیست همه کاربران' })
  @ApiResponse({ status: 200, description: 'لیست کاربران', type: [User] })
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'دریافت یک کاربر بر اساس آیدی' })
  @ApiParam({ name: 'id', description: 'آیدی منحصر به فرد کاربر (MongoID)' })
  @ApiResponse({ status: 200, description: 'کاربر پیدا شد', type: User })
  @ApiResponse({ status: 404, description: 'کاربر پیدا نشد' })
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'به‌روزرسانی اطلاعات کاربر' })
  @ApiParam({ name: 'id', description: 'آیدی کاربر' })
  @ApiBody({ type: UpdateUserDto })
  @ApiResponse({
    status: 200,
    description: 'کاربر با موفقیت به‌روزرسانی شد',
    type: User,
  })
  @ApiResponse({ status: 404, description: 'کاربر پیدا نشد' })
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'حذف کاربر' })
  @ApiParam({ name: 'id', description: 'آیدی کاربر برای حذف' })
  @ApiResponse({ status: 204, description: 'کاربر با موفقیت حذف شد' })
  @ApiResponse({ status: 404, description: 'کاربر پیدا نشد' })
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.usersService.delete(id);
  }
}
