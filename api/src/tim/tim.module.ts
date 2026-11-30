import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HttpClientModule } from '@nestjs/http-client';

import { TimTokenGuard } from './guards';
import { TimService } from './services';
import { timConfigFactory } from './tim-config.factory';

@Global()
@Module({
  imports: [ConfigModule.forFeature(timConfigFactory), HttpClientModule.register()],
  providers: [TimService, TimTokenGuard],
  exports: [TimService, TimTokenGuard],
})
export class TimModule {}
