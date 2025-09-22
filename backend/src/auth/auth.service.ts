import { Injectable, UnauthorizedException } from '@nestjs/common';
import bcrypt from 'bcrypt';
import jwt, { Secret } from 'jsonwebtoken';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../users/schemas/user.schema';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async login({ email, password }: { email: string; password: string }) {
    const user = await this.userModel.findOne({ email: email.toLowerCase(), active: true });
    if (!user) throw new UnauthorizedException('Credenciales inválidas');
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Credenciales inválidas');

    const secret = (process.env.JWT_SECRET || 'dev-secret') as Secret;
    const token = jwt.sign(
      { sub: String(user._id), role: user.role, companyId: String(user.companyId), email: user.email },
      secret,
      { expiresIn: (process.env.JWT_EXPIRES_IN as any) || '7d' },
    );
    return { token, role: user.role, companyId: user.companyId, userId: user._id, fullName: user.fullName };
  }

  async register(dto: RegisterDto) {
    const exists = await this.userModel.findOne({ email: dto.email.toLowerCase() });
    if (exists) throw new UnauthorizedException('Email ya registrado');
    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.userModel.create({ ...dto, email: dto.email.toLowerCase(), passwordHash });
    return { id: user._id };
  }
}