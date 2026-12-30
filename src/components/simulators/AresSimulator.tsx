'use client';

import React, { useState } from 'react';
import { Play, ZapOff, RotateCcw } from 'lucide-react';

type QueryType = 'confident' | 'ambiguous';

export function AresSimulator() {
  const [useBm25, setUseBm25] = useState(true);
  const [useCrossEncoder, setUseCrossEncoder] = useState(true);
  const [queryType, setQueryType] = useState<QueryType>('confident');
  const [shard1Killed, setShard1Killed] = useState(false);
  const [walRecovered, setWalRecovered] = useState(false);
  const [runCount, setRunCount] = useState(1);

  // Exact empirical BEIR SciFact measurements (5,183 abstracts, 300 queries)
  const ndcg = !useBm25 && !useCrossEncoder
    ? '0.6471'
    : useBm25 && !useCrossEncoder
    ? '0.6883'
    : !useBm25 && useCrossEncoder
    ? '0.6914'
    : '0.7003';

  const recall10 = !useBm25 && !useCrossEncoder
    ? '0.7833'
    : useBm25 && !useCrossEncoder
    ? '0.8290'
    : '0.8362';

  const hydeInvoked = queryType === 'ambiguous';
  const stageLatencyMs =
    11.01 + // single-pass coordinator embed
    (shard1Killed ? 2.1 : 3.24) + // gRPC scatter
    (useBm25 ? 0.02 : 0) + // RRF
    (useCrossEncoder ? 19.59 : 0) + // cross-encoder
    (hydeInvoked ? 410.0 : 0); // Vertex AI HyDE round-trip

  const handleKillShard = () => {
    setShard1Killed(true);
    setWalRecovered(false);
  };

  const handleRecoverShard = () => {
    setShard1Killed(false);
    setWalRecovered(true);
  };

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-col gap-3 pb-4 border-b border-[#222226]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setQueryType('confident');
                setRunCount((c) => c + 1);
              }}
              className={`touch-target sm:min-h-0 px-3 py-1.5 text-xs font-mono border transition-colors cursor-pointer ${
                queryType === 'confident'
                  ? 'border-[#ededef] bg-[#18181c] text-[#ededef]'
                  : 'border-[#222226] bg-[#0d0d0f] text-[#8a8a93] hover:text-[#ededef]'
              }`}
            >
              Confident Query (HyDE Skip)
            </button>
            <button
              type="button"
              onClick={() => {
                setQueryType('ambiguous');
                setRunCount((c) => c + 1);
              }}
              className={`touch-target sm:min-h-0 px-3 py-1.5 text-xs font-mono border transition-colors cursor-pointer ${
                queryType === 'ambiguous'
                  ? 'border-[#ededef] bg-[#18181c] text-[#ededef]'
                  : 'border-[#222226] bg-[#0d0d0f] text-[#8a8a93] hover:text-[#ededef]'
              }`}
            >
              Ambiguous Query (Trigger HyDE)
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {!shard1Killed ? (
              <button
                type="button"
                onClick={handleKillShard}
                className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#6b3b3b] bg-[#141012] text-[#c45b5b] hover:border-[#c45b5b] transition-colors cursor-pointer"
              >
                <ZapOff className="w-3 h-3" />
                <span>SIGKILL Shard-1</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRecoverShard}
                className="touch-target sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#3a5c44] bg-[#0f1511] text-[#52a86c] hover:border-[#52a86c] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Replay CRC32 WAL</span>
              </button>
            )}
          </div>
        </div>

        {/* Retrieval Stage Toggles */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="text-[#5a5a63] uppercase text-[10px] tracking-widest mr-1">Stages:</span>
          <span className="px-2.5 py-1 border border-[#34343b] bg-[#111113] text-[#ededef]">
            HNSW Dense (Always On)
          </span>
          <button
            type="button"
            onClick={() => {
              setUseBm25((v) => !v);
              setRunCount((c) => c + 1);
            }}
            className={`px-2.5 py-1 border transition-colors cursor-pointer ${
              useBm25
                ? 'border-[#ededef] bg-[#18181c] text-[#ededef]'
                : 'border-[#222226] bg-[#0d0d0f] text-[#5a5a63]'
            }`}
          >
            {useBm25 ? '✓' : '+'} BM25 + RRF (k=60)
          </button>
          <button
            type="button"
            onClick={() => {
              setUseCrossEncoder((v) => !v);
              setRunCount((c) => c + 1);
            }}
            className={`px-2.5 py-1 border transition-colors cursor-pointer ${
              useCrossEncoder
                ? 'border-[#ededef] bg-[#18181c] text-[#ededef]'
                : 'border-[#222226] bg-[#0d0d0f] text-[#5a5a63]'
            }`}
          >
            {useCrossEncoder ? '✓' : '+'} Cross-Encoder Rerank
          </button>
          <button
            type="button"
            onClick={() => setRunCount((c) => c + 1)}
            className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 border border-[#222226] text-[#8a8a93] hover:text-[#ededef] hover:border-[#34343b] cursor-pointer"
          >
            <Play className="w-3 h-3" />
            <span>Re-query (#{runCount})</span>
          </button>
        </div>
      </div>

      {/* Topology Diagram */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Coordinator */}
        <div className="p-3.5 border border-[#34343b] bg-[#111113] space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#ededef]">Coordinator</span>
            <span className="text-[#52a86c]">Healthy</span>
          </div>
          <div className="text-[11px] font-mono text-[#8a8a93] leading-relaxed">
            Single-pass MiniLM encode (11.01 ms) · SHA-256 ring (128 vnodes) · CoreDNS 5s TTL
          </div>
          <div className="pt-2 border-t border-[#222226] text-[11px] font-mono">
            Adaptive HyDE:{' '}
            {hydeInvoked ? (
              <span className="text-[#c29356]">Invoked (low margin)</span>
            ) : (
              <span className="text-[#52a86c]">Skipped (67% saved)</span>
            )}
          </div>
        </div>

        {/* Shard 0 */}
        <div className="p-3.5 border border-[#34343b] bg-[#111113] space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#ededef]">ares-shard-0</span>
            <span className="text-[#52a86c]">gRPC OK</span>
          </div>
          <div className="text-[11px] font-mono text-[#8a8a93] leading-relaxed">
            HNSW (M=32, ef=128) · Int8 (3.96×) {useBm25 ? '· BM25Okapi' : ''}
          </div>
          <div className="pt-2 border-t border-[#222226] text-[11px] font-mono text-[#8a8a93] tabular-nums">
            Local ANN p50: 0.147 ms · WAL fsync OK
          </div>
        </div>

        {/* Shard 1 (Killable) */}
        <div
          className={`p-3.5 border space-y-2 transition-colors ${
            shard1Killed
              ? 'border-[#6b3b3b] bg-[#141012]'
              : 'border-[#34343b] bg-[#111113]'
          }`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#ededef]">ares-shard-1</span>
            {shard1Killed ? (
              <span className="text-[#c45b5b]">SIGKILL · Down</span>
            ) : (
              <span className="text-[#52a86c]">gRPC OK</span>
            )}
          </div>
          <div className="text-[11px] font-mono text-[#8a8a93] leading-relaxed">
            {shard1Killed
              ? 'Coordinator dropped local subchannel pool; serving partial fan-out from shard-0 without 500s.'
              : walRecovered
              ? 'Recovered 1,000/1,000 docs in 38.09 ms; 22 corrupt tail bytes truncated via CRC32 check.'
              : 'StatefulSet PVC · CRC32 Append-Only WAL · Atomic compaction ready.'}
          </div>
          <div className="pt-2 border-t border-[#222226] text-[11px] font-mono tabular-nums">
            {shard1Killed ? (
              <span className="text-[#c45b5b]">Degraded (1/2 shards)</span>
            ) : walRecovered ? (
              <span className="text-[#52a86c]">WAL Restored · 38.09 ms</span>
            ) : (
              <span className="text-[#8a8a93]">Local ANN p50: 0.147 ms</span>
            )}
          </div>
        </div>
      </div>

      {/* Live Empirical Readout Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#222226] bg-[#0d0d0f] divide-y sm:divide-y-0 sm:divide-x divide-[#222226]">
        <div className="p-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#5a5a63]">
            BEIR NDCG@10
          </div>
          <div className="text-base font-mono text-[#ededef] tabular-nums mt-1">{ndcg}</div>
        </div>
        <div className="p-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#5a5a63]">
            Recall@10
          </div>
          <div className="text-base font-mono text-[#ededef] tabular-nums mt-1">{recall10}</div>
        </div>
        <div className="p-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#5a5a63]">
            Modeled E2E
          </div>
          <div className="text-base font-mono text-[#ededef] tabular-nums mt-1">
            {stageLatencyMs.toFixed(1)} ms
          </div>
        </div>
        <div className="p-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#5a5a63]">
            Index Memory
          </div>
          <div className="text-base font-mono text-[#ededef] tabular-nums mt-1">
            18.5 MB <span className="text-[11px] text-[#5a5a63]">(Int8)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
