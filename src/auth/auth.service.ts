import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
  // sementara hardcode (sesuai modul)
  private readonly users = [
    {
      id: 1,
      username: 'admin',
      password: 'admin123',
      role: 'ADMIN',
    },
    {
      id: 2,
      username: 'user',
      password: 'user123',
      role: 'USER',
    },
  ];

  login(username: string, password: string) {
    const user = this.users.find(
      (u) => u.username === username && u.password === password,
    );

    if (!user) {
      throw new UnauthorizedException('Username atau password salah');
    }

    return {
      message: 'Login berhasil',
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    };
  }
}
