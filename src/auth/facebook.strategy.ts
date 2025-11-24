import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, Profile } from 'passport-facebook';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FacebookStrategy extends PassportStrategy(Strategy, 'facebook') {
  constructor(private prisma: PrismaService) {

    // Si faltan variables, desactivar la estrategia sin crash
    if (
      !process.env.FACEBOOK_APP_ID ||
      !process.env.FACEBOOK_APP_SECRET ||
      !process.env.FACEBOOK_CALLBACK_URL
    ) {
      super(undefined as any);
      return;
    }

    super({
      clientID: process.env.FACEBOOK_APP_ID,
      clientSecret: process.env.FACEBOOK_APP_SECRET,
      callbackURL: process.env.FACEBOOK_CALLBACK_URL,
      profileFields: ['id', 'emails', 'name', 'displayName', 'photos'],
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: Profile,
    done: (error: any, user?: any) => void,
  ) {
    // Desactivado → evitar ejecución
    if (!process.env.FACEBOOK_APP_ID) {
      return done(new Error('Facebook login disabled'), null);
    }

    const fbId = profile.id;
    const email = profile.emails?.[0]?.value;
    const name = profile.displayName;
    const photo = profile.photos?.[0]?.value;

    if (!email) {
      return done(new Error('Facebook no devolvió email'), null);
    }

    let user = await this.prisma.user.findFirst({
      where: {
        OR: [
          { provider: 'facebook', providerId: fbId },
          { email },
        ],
      },
    });

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          name,
          email,
          provider: 'facebook',
          providerId: fbId,
          verified: true,
          photoUrl: photo || '',
          role: 'PACIENTE',
        },
      });
    }

    done(null, user);
  }
}
