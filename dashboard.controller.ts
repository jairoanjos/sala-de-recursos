// import { Controller, Get, Render } from '@nestjs/common';

// @Controller('dashboard')
// export class DashboardController {

//   @Get()
//   @Render('dashboard/inicial')
//   inicial() {

//     return {
//       titulo: 'Dashboard',
//     };

//   }

// }

import { Controller, Get, Render } from '@nestjs/common';

@Controller('dashboard')
export class DashboardController {

    @Get()
    @Render('dashboard/inicial')
    inicial() {

        return {
            titulo: 'Dashboard'
        };

    }

}