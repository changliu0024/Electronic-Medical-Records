import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../shared/guards/auth.guard';
import { StudentListPageComponent } from './student-list-page/student-list-page.component';
import { PATH_STUDENTS } from './students.global';

const routes: Routes = [{ path: PATH_STUDENTS, component: StudentListPageComponent, canActivate: [AuthGuard] }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StudentsRoutingModule {}
