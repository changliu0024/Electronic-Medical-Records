import { TestBed } from '@angular/core/testing';
import { MessageService } from 'primeng/api';

import { ToastService } from './toast.service';

describe('ToastService', () => {
  let service: ToastService;

  beforeEach(() => {
    const messageService = jasmine.createSpyObj('MessageService', ['add', 'clear']);
    const addSpy = messageService.add.and.returnValue(void 0);
    const clearSpy = messageService.clear.and.returnValue(void 0);

    TestBed.configureTestingModule({
      providers: [{ provide: MessageService, useValue: messageService }],
    });
    service = TestBed.inject(ToastService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
