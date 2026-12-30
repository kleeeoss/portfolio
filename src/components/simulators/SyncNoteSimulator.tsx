'use client';

import React, { useState } from 'react';
import { RefreshCw, AlertTriangle, Lock, Search } from 'lucide-react';

export function SyncNoteSimulator() {
  const [version, setVersion] = useState(1);
  const [replica1Text, setReplica1Text] = useState('K8s pod networking notes · pgvector HNSW');
  const [replica2Text, setReplica2Text] = useState('K8s pod networking notes · pgvector HNSW');
  const [lastEvent, setLastEvent] = useState<{
    status: string;
    tone: 'sage' | 'rose';
    detail: string;
  }>({
    status: 'Synced (v1)',
    tone: 'sage',
    detail: 'Both replicas subscribed to Redis Pub/Sub channel syncnote:tenant:user_a.',
  });
  const [backlinks, setBacklinks] = useState<string[]>([
    'CoreDNS Headless Service Discovery (cosine 0.88)',
    'PostgreSQL FORCE RLS Policies (cosine 0.81)',
  ]);

  const handleSaveEdit = () => {
    const nextV = version + 1;
    const nextText = `Distributed sync revision v${nextV} · Transactional Outbox verified`;
    setVersion(nextV);
    setReplica1Text(nextText);
    setReplica2Text(nextText);
    setLastEvent({
      status: `HTTP 200 · Synced v${nextV} (7.09 ms WS)`,
      tone: 'sage',
      detail: `api-1 committed v${nextV} + outbox_events in 1 ACID tx → Redis Pub/Sub pushed live update to api-2 in 7.09 ms p50 → AI worker updated pgvector backlinks.`,
    });
    setBacklinks([
      'Transactional Outbox FOR UPDATE SKIP LOCKED (cosine 0.92)',
      'Redis Streams XREADGROUP / XACK Semantics (cosine 0.86)',
    ]);
  };

  const handleStaleConflict = () => {
    setLastEvent({
      status: `HTTP 409 Conflict (If-Match: "${Math.max(1, version - 1)}" != "${version}")`,
      tone: 'rose',
      detail: `Stale writer attempted PUT with outdated ETag. SELECT ... FOR UPDATE rejected overwrite and returned authoritative server v${version} (verified 1×200 / 9×409 under 10-writer race).`,
    });
  };

  const handleTenantBProbe = () => {
    setLastEvent({
      status: 'PostgreSQL FORCE RLS → 0 rows returned',
      tone: 'sage',
      detail:
        'Executed raw SELECT * FROM notes as non-superuser role syncnote_app with SET LOCAL app.current_user_id = tenant_b. Database planner enforced zero cross-tenant leakage.',
    });
  };

  const handleHybridSearch = () => {
    setLastEvent({
      status: 'Hybrid RRF Search · 16.99 ms p50 / 18.86 ms p95',
      tone: 'sage',
      detail:
        'Fused tenant-scoped pgvector HNSW cosine ranking + PostgreSQL tsvector full-text search via Reciprocal Rank Fusion (k=60).',
    });
  };

  return (
    <div className="space-y-5">
      {/* Interactive Actions */}
      <div className="flex flex-wrap items-center gap-1.5 pb-4 border-b border-[#222226]">
        <button
          type="button"
          onClick={handleSaveEdit}
          className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#ededef] bg-[#ededef] text-[#0a0a0b] hover:bg-[#d8d8dc] transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Save Edit on api-1</span>
        </button>
        <button
          type="button"
          onClick={handleStaleConflict}
          className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#6b3b3b] bg-[#141012] text-[#c45b5b] hover:border-[#c45b5b] transition-colors cursor-pointer"
        >
          <AlertTriangle className="w-3 h-3" />
          <span>Stale Write (409)</span>
        </button>
        <button
          type="button"
          onClick={handleTenantBProbe}
          className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#222226] bg-[#111113] text-[#ededef] hover:border-[#34343b] transition-colors cursor-pointer"
        >
          <Lock className="w-3 h-3" />
          <span>Query as Tenant B (RLS)</span>
        </button>
        <button
          type="button"
          onClick={handleHybridSearch}
          className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#222226] bg-[#0d0d0f] text-[#8a8a93] hover:text-[#ededef] hover:border-[#34343b] transition-colors cursor-pointer"
        >
          <Search className="w-3 h-3" />
          <span>Hybrid RRF Search</span>
        </button>
      </div>

      {/* Dual-Replica Sync Panes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3.5 border border-[#34343b] bg-[#111113] space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#ededef]">Client Tab A → api-1</span>
            <span className="text-[#8a8a93] tabular-nums">ETag: &quot;v{version}&quot;</span>
          </div>
          <div className="p-2.5 border border-[#222226] bg-[#0d0d0f] text-xs font-mono text-[#ededef]">
            {replica1Text}
          </div>
          <div className="text-[10px] font-mono text-[#5a5a63]">
            PostgreSQL TX + outbox_events → Redis Pub/Sub
          </div>
        </div>

        <div className="p-3.5 border border-[#34343b] bg-[#111113] space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#ededef]">Client Tab B → api-2</span>
            <span className="text-[#52a86c] tabular-nums">WS Live · 7.09 ms</span>
          </div>
          <div className="p-2.5 border border-[#222226] bg-[#0d0d0f] text-xs font-mono text-[#ededef]">
            {replica2Text}
          </div>
          <div className="text-[10px] font-mono text-[#5a5a63]">
            Cross-replica fan-out via psubscribe(&quot;syncnote:tenant:*&quot;)
          </div>
        </div>
      </div>

      {/* Outbox Backlinks */}
      <div className="border border-[#222226] bg-[#0d0d0f] p-3.5 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#5a5a63]">
          <span>Async Outbox Worker · pgvector Semantic Backlinks</span>
          <span className="text-[#8a8a93]">115/115 enriched</span>
        </div>
        <div className="space-y-1">
          {backlinks.map((link) => (
            <div key={link} className="text-xs font-mono text-[#b8b8c0]">
              → {link}
            </div>
          ))}
        </div>
      </div>

      {/* Result Banner */}
      <div
        className={`p-3.5 border text-xs font-mono space-y-1 ${
          lastEvent.tone === 'rose'
            ? 'border-[#6b3b3b] bg-[#141012]'
            : 'border-[#222226] bg-[#0d0d0f]'
        }`}
      >
        <div className={lastEvent.tone === 'rose' ? 'text-[#c45b5b]' : 'text-[#52a86c]'}>
          {lastEvent.status}
        </div>
        <div className="text-[#8a8a93] leading-relaxed">{lastEvent.detail}</div>
      </div>
    </div>
  );
}
