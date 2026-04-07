import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';

@Injectable()
export class EventService {
    private events: any[] = [];
    private id = 1;

    create(dto) {
        const date = new Date(dto.date);

        if (date <= new Date()) {
            throw new BadRequestException('Fecha inválida');
        }

        const event = {
            id: this.id++,
            ...dto,
            availableSpots: dto.capacity,
            active: true,
        };

        this.events.push(event);
        return event;
    }

    findAll() {
        return this.events;
    }

    findOne(id: number) {
        const event = this.events.find((e) => e.id === id);

        if (!event) {
            throw new NotFoundException();
        }

        return event;
    }

    update(id: number, dto) {
        const event = this.findOne(id);

        if (dto.date) {
            const date = new Date(dto.date);
            if (date <= new Date()) {
                throw new BadRequestException();
            }
        }

        Object.assign(event, dto);
        return event;
    }

    deactivate(id: number) {
        const event = this.findOne(id);

        if (event.availableSpots !== event.capacity) {
            throw new BadRequestException();
        }

        event.active = false;
        return event;
    }

    remove(id: number) {
        const event = this.findOne(id);

        this.events = this.events.filter((e) => e.id !== id);
        return event;
    }
}
