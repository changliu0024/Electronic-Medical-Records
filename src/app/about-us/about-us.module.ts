import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../shared/shared.module';

// Components
import { AboutUsPageComponent } from './about-us-page/about-us-page.component';

// PrimeNG
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

import { DeveloperCardComponent } from './developer-card/developer-card.component';

@NgModule({
  declarations: [AboutUsPageComponent, DeveloperCardComponent],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule,

    // PrimeNG
    ButtonModule,
    CardModule,
  ],
})
export class AboutUsModule {}
