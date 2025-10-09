import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      console.log('No token provided');
      throw new UnauthorizedException('No token provided');
    }

    const token = authHeader.split(' ')[1];
    const secret = 'supersecret';

    try {
      const payload = this.jwtService.verify(token, { secret });
      //console.log('Decoded Payload in AuthGuard:', payload);

      request.user = payload;
      return true;
    } catch (error) {
      console.log('Invalid token:', error.message);
      throw new UnauthorizedException('Invalid token');
    }
  }
}
