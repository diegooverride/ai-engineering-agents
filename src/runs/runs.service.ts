import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { requireCorrelationId } from '../common/correlation-id';
import { PipelineService } from '../pipeline/pipeline.service';
import { CreateRunDto } from './dto/create-run.dto';
import { HitlDto } from './dto/hitl.dto';
import { AgentRun } from './run.types';

@Injectable()
export class RunsService {
  private readonly runs = new Map<string, AgentRun>();

  constructor(private readonly pipeline: PipelineService) {}

  async create(dto: CreateRunDto): Promise<AgentRun> {
    const now = new Date().toISOString();
    const draft: AgentRun = {
      id: randomUUID(),
      kind: dto.kind,
      prompt: dto.prompt,
      status: 'queued',
      correlationId: requireCorrelationId(),
      createdAt: now,
      updatedAt: now,
      steps: [],
      injectionReasons: [],
    };

    const started = await this.pipeline.start(draft);
    this.runs.set(started.id, started);
    return started;
  }

  get(id: string): AgentRun {
    const run = this.runs.get(id);
    if (!run) {
      throw new NotFoundException(`Run not found: ${id}`);
    }
    return run;
  }

  async hitl(id: string, dto: HitlDto): Promise<AgentRun> {
    const run = this.get(id);
    if (run.status !== 'awaiting_hitl') {
      throw new BadRequestException(
        `Run ${id} is not awaiting HITL (status=${run.status})`,
      );
    }

    const decidedAt = new Date().toISOString();
    if (dto.decision === 'reject') {
      const rejected: AgentRun = {
        ...run,
        status: 'rejected',
        hitl: { decision: 'reject', note: dto.note, decidedAt },
        updatedAt: decidedAt,
      };
      this.runs.set(id, rejected);
      return rejected;
    }

    const approved: AgentRun = {
      ...run,
      hitl: { decision: 'approve', note: dto.note, decidedAt },
      updatedAt: decidedAt,
    };
    const resumed = await this.pipeline.resumeAfterHitl(approved);
    this.runs.set(id, resumed);
    return resumed;
  }

  list(): AgentRun[] {
    return [...this.runs.values()];
  }
}
