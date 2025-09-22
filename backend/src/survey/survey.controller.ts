import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorators';
import { Role } from '../common/roles.enum';
import { AuthGuard } from '../common/guards/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { MailerServiceX } from '../mailer/mailer.service';

@Controller('survey')
@UseGuards(AuthGuard, RolesGuard)
export class SurveyController {
  constructor(private mailer: MailerServiceX) {}

  @Post()
  @Roles(Role.Usuario)
  async send(@Body() body: { q1: string; q2: string; q3: string; comments?: string }) {
    const html = `
      <h3>Encuesta de Satisfacción Casino Virtual</h3>
      <p>¿Qué tal te pareció el almuerzo?: ${body.q1}</p>
      <p>¿Qué te pareció la presentación y empaque del almuerzo?: ${body.q2}</p>
      <p>¿Qué tal estuvo el tiempo de entrega?: ${body.q3}</p>
      <p>Comentarios: ${body.comments || ''}</p>
    `;
    await this.mailer.send('casinovirtual@refribreak.com', 'Encuesta de Satisfacción Casino Virtual', html);
    return { ok: true };
  }
}