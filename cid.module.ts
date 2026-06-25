import { Module } from '@nestjs/common';
import { DatabaseModule } from '../config/constants/database/database.module';
import { CidController } from './cid.controller';
import { CidService } from './cid.service';
import { cidProviders } from './cid.providers';

@Module({
  imports: [DatabaseModule],
  controllers: [CidController],
  providers: [
    CidService,
    ...cidProviders,
  ],
  exports: [CidService],
})
export class CidModule {}