import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateRunDto } from './dto/create-run.dto';
import { HitlDto } from './dto/hitl.dto';
import { RunsService } from './runs.service';

@Controller('runs')
export class RunsController {
  constructor(private readonly runs: RunsService) {}

  @Post()
  create(@Body() dto: CreateRunDto) {
    return this.runs.create(dto);
  }

  @Get()
  list() {
    return this.runs.list();
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.runs.get(id);
  }

  @Post(':id/hitl')
  hitl(@Param('id') id: string, @Body() dto: HitlDto) {
    return this.runs.hitl(id, dto);
  }
}
