import { Injectable, Logger } from '@nestjs/common';
import { ArchitectAgent } from '../agents/architect.agent';
import { DocsAgent } from '../agents/docs.agent';
import { QaAgent } from '../agents/qa.agent';
import { ReviewerAgent } from '../agents/reviewer.agent';
import { SecurityAgent } from '../agents/security.agent';
import { AgentStepResult } from '../agents/agent.types';
import { CostMeterService } from '../observability/cost-meter.service';
import { PromptInjectionGate } from '../safety/prompt-injection.gate';
import { AgentRun } from '../runs/run.types';

@Injectable()
export class PipelineService {
  private readonly logger = new Logger(PipelineService.name);

  constructor(
    private readonly injectionGate: PromptInjectionGate,
    private readonly costMeter: CostMeterService,
    private readonly architect: ArchitectAgent,
    private readonly security: SecurityAgent,
    private readonly qa: QaAgent,
    private readonly reviewer: ReviewerAgent,
    private readonly docs: DocsAgent,
  ) {}

  /**
   * Start a run. May pause at awaiting_hitl when the injection gate fires.
   * Otherwise runs the full specialized-agent pipeline synchronously.
   */
  async start(run: AgentRun): Promise<AgentRun> {
    const gate = this.injectionGate.evaluate(run.prompt);
    if (gate.flagged) {
      this.logger.warn(
        {
          runId: run.id,
          reasons: gate.reasons,
          correlationId: run.correlationId,
        },
        'Prompt injection heuristic flagged; pausing for HITL',
      );
      return {
        ...run,
        status: 'awaiting_hitl',
        injectionReasons: gate.reasons,
        updatedAt: new Date().toISOString(),
      };
    }

    return this.executePipeline(run);
  }

  async resumeAfterHitl(run: AgentRun): Promise<AgentRun> {
    return this.executePipeline(run);
  }

  private async executePipeline(run: AgentRun): Promise<AgentRun> {
    const steps: AgentStepResult[] = [];
    const agents = [
      this.architect,
      this.security,
      this.qa,
      this.reviewer,
      this.docs,
    ];

    let working: AgentRun = {
      ...run,
      status: 'running',
      updatedAt: new Date().toISOString(),
    };

    try {
      for (const agent of agents) {
        const step = await agent.run({
          prompt: working.prompt,
          prior: steps,
        });
        steps.push(step);
        this.costMeter.record(step.usage);
      }

      working = {
        ...working,
        status: 'completed',
        steps,
        cost: this.costMeter.get(working.correlationId),
        updatedAt: new Date().toISOString(),
      };
      return working;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'unknown error';
      return {
        ...working,
        status: 'failed',
        steps,
        error: message,
        cost: this.costMeter.get(working.correlationId),
        updatedAt: new Date().toISOString(),
      };
    }
  }
}
