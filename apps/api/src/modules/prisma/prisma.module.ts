import { Module, Global } from '@nestjs/common';
import { PrismaService } from '@luminaoj/database';

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
