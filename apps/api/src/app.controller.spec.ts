import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let controller: AppController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    controller = module.get<AppController>(AppController);
  });

  it('should initialize successfully', () => {
    expect(controller).toBeDefined();
  });

  it('should return Hello World', () => {
    expect(controller.getHello()).toBe('Hello World!');
  });

  it('should return healthy API status', () => {
    expect(controller.health()).toEqual({
      status: 'ok',
      application: 'AMIT 2.0',
      service: 'Backend API',
      version: '0.1.0',
    });
  });
});
