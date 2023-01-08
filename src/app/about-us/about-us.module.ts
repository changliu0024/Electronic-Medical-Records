import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../shared/shared.module';

// Components
import { AboutUsPageComponent } from './about-us-page/about-us-page.component';

import { DeveloperCardComponent } from './developer-card/developer-card.component';
import { UIModule } from '../ui/ui.module';

@NgModule({
  declarations: [AboutUsPageComponent, DeveloperCardComponent],
  imports: [CommonModule, SharedModule, RouterModule, UIModule],
})
export class AboutUsModule {}
