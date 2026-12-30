'use client';

import React, { useState } from 'react';
import { Play, ZapOff, ShieldAlert, Check, RotateCcw } from 'lucide-react';

type NodeState =
  | 'PENDING'
  | 'RUNNING'
  | 'COMPLETED'
  | 'CACHED'
  | 'WAITING_APPROVAL'
  | 'BUDGET_HALTED';

interface DagNode {
  id: string;
  label: string;
  deps: string;
  state: NodeState;
  detail: string;
}

const INITIAL_NODES: DagNode[] = [
  { id: 'aws', label: 'aws_audit', deps: 'root', state: 'COMPLETED', detail: 'Fast tier · $0.0004' },
  { id: 'gcp', label: 'gcp_audit', deps: 'root', state: 'COMPLETED', detail: 'Fast tier · $0.0004' },
  {
    id: 'escalate',
    label: 'schema_verify',
    deps: 'root',
    state: 'COMPLETED',
    detail: 'Fast→Strong (3 attempts) · $0.0012',
  },
  {
    id: 'deploy',
    label: 'compare_deploy',
    deps: 'aws, gcp, escalate',
    state: 'WAITING_APPROVAL',
    detail: 'HITL Gate · Awaiting operator',
  },
];

export function LeviathanSimulator() {
  const [nodes, setNodes] = useState<DagNode[]>(INITIAL_NODES);
  const [events, setEvents] = useState<string[]>([
    'RUN_CREATED · Kahn O(V+E) topological check passed (4 nodes, 0 cycles)',
    'TASK_COMPLETED · aws_audit & gcp_audit finished on fast tier (gemini-3.5-flash-lite)',
    'TIER_ESCALATED · schema_verify escalated fast → strong after Pydantic V2 feedback',
    'TASK_WAITING_APPROVAL · compare_deploy paused at HITL gate',
  ]);
  const [summary, setSummary] = useState({
    mode: 'Cold Run (HITL Paused)',
    elapsed: '1127.4 ms',
    cost: '$0.001995',
    cacheHits: '0 / 4',
  });

  const runCold = () => {
    setNodes(INITIAL_NODES);
    setEvents([
      'RUN_CREATED · Kahn O(V+E) validated 4-node DAG (budget cap $0.50)',
      'TASK_DISPATCHED · Enqueued root frontier to AWS SQS with visibility heartbeats',
      'TIER_ESCALATED · schema_verify escalated fast → strong (cumulative spend tracked)',
      'TASK_WAITING_APPROVAL · compare_deploy paused at HITL gate (click Approve HITL)',
    ]);
    setSummary({
      mode: 'Cold Run (HITL Paused)',
      elapsed: '1127.4 ms',
      cost: '$0.001995',
      cacheHits: '0 / 4',
    });
  };

  const replayWarm = () => {
    setNodes([
      { id: 'aws', label: 'aws_audit', deps: 'root', state: 'CACHED', detail: 'Redis SHA-256 · $0.00' },
      { id: 'gcp', label: 'gcp_audit', deps: 'root', state: 'CACHED', detail: 'Redis SHA-256 · $0.00' },
      { id: 'escalate', label: 'schema_verify', deps: 'root', state: 'CACHED', detail: 'Redis SHA-256 · $0.00' },
      { id: 'deploy', label: 'compare_deploy', deps: 'aws, gcp, escalate', state: 'CACHED', detail: 'Redis SHA-256 · $0.00' },
    ]);
    setEvents([
      'RUN_CREATED · Identical SHA-256(prompt, schema, tier) signature detected',
      'CACHE_HIT · 4/4 steps served directly from Redis Step Cache (3.93× faster)',
      'RUN_COMPLETED · Total LLM cost $0.000000 (100% spend eliminated)',
    ]);
    setSummary({
      mode: 'Warm Redis Replay',
      elapsed: '286.9 ms',
      cost: '$0.000000',
      cacheHits: '4 / 4',
    });
  };

  const injectSigkill = () => {
    setNodes([
      { id: 'aws', label: 'aws_audit', deps: 'root', state: 'COMPLETED', detail: 'Preserved in PG · 0 re-run' },
      { id: 'gcp', label: 'gcp_audit', deps: 'root', state: 'COMPLETED', detail: 'Preserved in PG · 0 re-run' },
      { id: 'escalate', label: 'schema_verify', deps: 'root', state: 'COMPLETED', detail: 'Recovered from SQS Resp Q' },
      { id: 'deploy', label: 'compare_deploy', deps: 'aws, gcp, escalate', state: 'COMPLETED', detail: 'Dispatched post-recovery' },
    ]);
    setEvents([
      'CHAOS_EVENT · docker kill -s SIGKILL leviathan-orchestrator-1 mid-DAG',
      'ORCHESTRATOR_BOOT · recover_inflight_runs() replayed 8 durable PostgreSQL events',
      'ZERO_DUPLICATE_SPEND · Skipped already-COMPLETED nodes; drained SQS Response Queue',
      'RUN_COMPLETED · 3/3 remaining stages converged in 2.81 s',
    ]);
    setSummary({
      mode: 'SIGKILL Recovered',
      elapsed: '2.81 s',
      cost: '$0.00 duplicate',
      cacheHits: 'Event Log',
    });
  };

  const approveHitl = () => {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === 'deploy'
          ? { ...n, state: 'COMPLETED', detail: 'Approved via POST /approve' }
          : n
      )
    );
    setEvents((prev) => [
      ...prev.slice(-3),
      'TASK_APPROVED · Operator authorized compare_deploy → SQS dispatched → RUN_COMPLETED',
    ]);
    setSummary((s) => ({ ...s, mode: 'Completed (HITL Approved)' }));
  };

  const tripBudgetBreaker = () => {
    setNodes([
      { id: 'aws', label: 'heavy_task', deps: 'root', state: 'COMPLETED', detail: 'Spent $0.325 > $0.05 cap' },
      { id: 'gcp', label: 'downstream_a', deps: 'heavy_task', state: 'BUDGET_HALTED', detail: 'BFS cascade · not queued' },
      { id: 'escalate', label: 'downstream_b', deps: 'heavy_task', state: 'BUDGET_HALTED', detail: 'BFS cascade · not queued' },
      { id: 'deploy', label: 'compare_deploy', deps: 'downstream_*', state: 'BUDGET_HALTED', detail: 'BFS cascade · not queued' },
    ]);
    setEvents([
      'RUN_CREATED · Hard FinOps budget ceiling set to max_budget_usd = $0.05',
      'FINOPS_BREACH · heavy_task reported $0.325 cumulative spend (> $0.05 cap)',
      'BUDGET_HALTED · BFS cascade halted 3 downstream nodes before SQS enqueue',
    ]);
    setSummary({
      mode: 'BUDGET_HALTED',
      elapsed: 'Halted',
      cost: '$0.325 / $0.05',
      cacheHits: '0 queued',
    });
  };

  const statusColor = (state: NodeState) => {
    switch (state) {
      case 'COMPLETED':
      case 'CACHED':
        return 'text-[#52a86c]';
      case 'WAITING_APPROVAL':
        return 'text-[#c29356]';
      case 'BUDGET_HALTED':
        return 'text-[#c45b5b]';
      default:
        return 'text-[#8a8a93]';
    }
  };

  const hasHitlPending = nodes.some((n) => n.state === 'WAITING_APPROVAL');

  return (
    <div className="space-y-5">
      {/* Interactive Action Strip */}
      <div className="flex flex-wrap items-center gap-1.5 pb-4 border-b border-[#222226]">
        <button
          type="button"
          onClick={runCold}
          className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#ededef] bg-[#ededef] text-[#0a0a0b] hover:bg-[#d8d8dc] transition-colors cursor-pointer"
        >
          <Play className="w-3 h-3" />
          <span>Run Cold</span>
        </button>
        <button
          type="button"
          onClick={replayWarm}
          className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#222226] bg-[#111113] text-[#ededef] hover:border-[#34343b] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay Warm (Redis)</span>
        </button>
        <button
          type="button"
          onClick={injectSigkill}
          className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#6b3b3b] bg-[#141012] text-[#c45b5b] hover:border-[#c45b5b] transition-colors cursor-pointer"
        >
          <ZapOff className="w-3 h-3" />
          <span>Inject SIGKILL</span>
        </button>
        <button
          type="button"
          onClick={tripBudgetBreaker}
          className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#222226] bg-[#0d0d0f] text-[#c29356] hover:border-[#c29356] transition-colors cursor-pointer"
        >
          <ShieldAlert className="w-3 h-3" />
          <span>Trip $0.05 Cap</span>
        </button>
        {hasHitlPending && (
          <button
            type="button"
            onClick={approveHitl}
            className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#3a5c44] bg-[#0f1511] text-[#52a86c] hover:border-[#52a86c] transition-colors cursor-pointer"
          >
            <Check className="w-3 h-3" />
            <span>Approve HITL</span>
          </button>
        )}
      </div>

      {/* DAG Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {nodes.map((node) => (
          <div
            key={node.id}
            className={`p-3.5 border transition-colors ${
              node.state === 'BUDGET_HALTED'
                ? 'border-[#6b3b3b] bg-[#141012]'
                : node.state === 'WAITING_APPROVAL'
                ? 'border-[#5c482c] bg-[#14120e]'
                : 'border-[#222226] bg-[#111113]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-mono text-[#ededef]">{node.label}</span>
              <span className={`text-[10px] font-mono uppercase tracking-wider ${statusColor(node.state)}`}>
                {node.state}
              </span>
            </div>
            <div className="text-[11px] font-mono text-[#5a5a63] mb-1.5">deps: {node.deps}</div>
            <div className="text-[11px] font-mono text-[#8a8a93]">{node.detail}</div>
          </div>
        ))}
      </div>

      {/* Telemetry Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#222226] bg-[#0d0d0f] divide-y sm:divide-y-0 sm:divide-x divide-[#222226]">
        <div className="p-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#5a5a63]">State</div>
          <div className="text-xs font-mono text-[#ededef] mt-1">{summary.mode}</div>
        </div>
        <div className="p-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#5a5a63]">Latency</div>
          <div className="text-xs font-mono text-[#ededef] tabular-nums mt-1">{summary.elapsed}</div>
        </div>
        <div className="p-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#5a5a63]">FinOps Spend</div>
          <div className="text-xs font-mono text-[#ededef] tabular-nums mt-1">{summary.cost}</div>
        </div>
        <div className="p-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#5a5a63]">Cache / Queue</div>
          <div className="text-xs font-mono text-[#ededef] tabular-nums mt-1">{summary.cacheHits}</div>
        </div>
      </div>

      {/* Durable Event Log */}
      <div className="border border-[#222226] bg-[#0d0d0f] divide-y divide-[#1a1a1e]">
        <div className="px-3.5 py-2 text-[10px] font-mono uppercase tracking-widest text-[#5a5a63]">
          PostgreSQL Append-Only Event Stream (workflow_events)
        </div>
        {events.map((ev, i) => (
          <div key={i} className="px-3.5 py-2 text-xs font-mono text-[#b8b8c0]">
            <span className="text-[#5a5a63] mr-2 tabular-nums">0{i + 1}</span>
            {ev}
          </div>
        ))}
      </div>
    </div>
  );
}
