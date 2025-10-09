import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(protected config: ConfigService) {
    const secret = config.get<string>('JWT_SECRET');
    console.log('Loaded JWT_SECRET:', secret); // ✅ Debugging line
    // ✅ Inject ConfigService
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: config.get<string>('JWT_SECRET') || 'supersecret',
    });
  }

  async validate(payload: { sub: string; email: string }) {
    if (!payload.sub) {
      throw new Error('Invalid JWT payload: missing "sub"');
    }
    return { id: payload.sub, email: payload.email };
  }
}
