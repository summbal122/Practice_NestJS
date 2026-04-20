import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller() //Decorator
//mark the class as a controller
export class AppController {
  // CLASS (this is the controller)
  constructor(private readonly appService: AppService) {}
// dependency injection (service injected here)
  @Get()
   // DECORATOR
  // Maps this method to HTTP GET
  getHello(): string {
    // METHOD (function inside class)
    return this.appService.getHello();
  }
}
//login to odoo, slack and zoho
//intsalled VS code, node.js, npm and git
// Watched a tutorial on nest.js. Learned the folder structure in nest.js framework. Understood the difference between nest and next.js, and controllers and decorators.
//practiced the syntax for controllers. 