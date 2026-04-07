import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ReservationService } from './reservation.service';

@Controller('reservations')
export class ReservationController {
    constructor(private readonly reservationService: ReservationService) {}

    @Post()
    create(@Body() dto) {
        return this.reservationService.create(dto);
    }

    @Get()
    findAll() {
        return this.reservationService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.reservationService.findOne(+id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() dto) {
        return this.reservationService.update(+id, dto);
    }

    @Patch(':id/cancel')
    cancel(@Param('id') id: string) {
        return this.reservationService.cancel(+id);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.reservationService.remove(+id);
    }
}
