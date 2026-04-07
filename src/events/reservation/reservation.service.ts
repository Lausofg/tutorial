import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Reservation } from '../entities/reservation.entity';
import { Event } from '../entities/event.entity';

@Injectable()
export class ReservationService {
    constructor(
        @InjectRepository(Reservation)
        private reservationRepo: Repository<Reservation>,

        @InjectRepository(Event)
        private eventRepo: Repository<Event>,
    ) {}

    async create(dto) {
        const event = await this.eventRepo.findOne({
            where: { id: dto.eventId },
        });

        if (!event) throw new NotFoundException();

        if (!event.isActive) throw new BadRequestException();

        if (new Date(event.date) <= new Date()) {
            throw new BadRequestException();
        }

        if (event.availableSpots < dto.quantity) {
            throw new BadRequestException();
        }

        const reservation = this.reservationRepo.create({
            ...dto,
            status: 'ACTIVE',
        });

        event.availableSpots -= dto.quantity;

        await this.eventRepo.save(event);
        return this.reservationRepo.save(reservation);
    }

    async findAll() {
        return this.reservationRepo.find();
    }

    async findOne(id: number) {
        const reservation = await this.reservationRepo.findOne({
            where: { id },
        });

        if (!reservation) throw new NotFoundException();

        return reservation;
    }

    async update(id: number, dto) {
        const reservation = await this.findOne(id);

        Object.assign(reservation, dto);
        return this.reservationRepo.save(reservation);
    }

    async cancel(id: number) {
        const reservation = await this.findOne(id);

        if (reservation.status === 'CANCELLED') {
            throw new BadRequestException();
        }

        const event = await this.eventRepo.findOne({
            where: { id: reservation.event.id },
        });

        if (!event) {
            throw new NotFoundException();
        }

        event.availableSpots += reservation.quantity;

        reservation.status = 'CANCELLED' as any;

        await this.eventRepo.save(event);
        return this.reservationRepo.save(reservation);
    }

    async remove(id: number) {
        const reservation = await this.findOne(id);

        await this.reservationRepo.remove(reservation);
        return reservation;
    }
}
