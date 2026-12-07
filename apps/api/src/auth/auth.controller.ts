import { Public } from '@nestjs/authentication';
import { Body, Controller, Post } from '@nestjs/common';

import { AuthService } from './auth.service.js';
import { AuthDto } from './dto.js';

@Public()
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login() {}

  @Post('register')
  register(@Body() registerDto: AuthDto) {
    this.authService.createUser(registerDto);
  }

  @Post('logout')
  logout() {}
}
