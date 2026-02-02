import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  // LOGIN SERVICE
  login(username: string, password: string) {
    // 🔴 contoh user dummy (nanti ganti DB)
    if (username !== 'admin' || password !== 'admin123') {
      throw new UnauthorizedException('Username atau password salah');
    }

    const payload = {
      username,
      role: 'ADMIN',
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
