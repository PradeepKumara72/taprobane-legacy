import { NodeData } from '@/store/types';

export const SCENE_DEFAULTS = {
  cameraPosition: [0, 0, 8] as [number, number, number],
  cameraLookAt: [0, 0, 0] as [number, number, number],
  fov: 45,
  near: 0.1,
  far: 100,
  minDpr: 1,
  maxDpr: 2,
};

export const MOCK_CONSULTANT_DATA = {
  name: 'Dr. Evelyn Vance',
  title: 'Principal AI Architect & Advisor',
  specialization: 'Architecting ultra-low latency LLM inference clusters, autonomous multi-agent swarms, and enterprise-grade generative intelligence pipelines.',
  availableForHire: true,
  stats: [
    { label: 'MODELS', value: 'LLM / VLM' },
    { label: 'INFRA', value: 'vLLM / TRT' },
    { label: 'SCALE', value: '<20ms P99' },
  ],
};

export const NODES_DATA: NodeData[] = [
  {
    id: 'deepseek-v3',
    label: 'DeepSeek & MoE Serving',
    category: 'LLM',
    description: 'High-throughput Mixture-of-Experts inference pipeline optimized for sparse activation and dynamic tensor parallelism.',
    position: [-2.4, 1.2, 0],
    metrics: {
      latency: '14.2ms',
      throughput: '2,400 t/s',
      accuracy: '98.4%',
    },
    details: {
      stack: ['vLLM', 'TensorRT-LLM', 'Triton', 'Ray Core'],
      useCase: 'Tier-1 enterprise conversational reasoning and code generation.',
      impact: '68% hardware compute reduction via custom FP8 quantization kernels.',
    },
  },
  {
    id: 'agentic-swarms',
    label: 'Autonomous Agent Orchestration',
    category: 'Agentic',
    description: 'Self-correcting, event-driven multi-agent workflows executing hierarchical planning and deterministic tool synthesis.',
    position: [2.2, 1.4, -0.5],
    metrics: {
      latency: '85ms',
      throughput: '450 tasks/m',
      accuracy: '99.1%',
    },
    details: {
      stack: ['LangGraph', 'Temporal.io', 'Semantic Kernel', 'FastAPI'],
      useCase: 'Automated code reviews, risk assessment & SEC filing reconciliation.',
      impact: 'Zero human intervention in 94% of continuous operational tasks.',
    },
  },
  {
    id: 'multimodal-vision',
    label: 'Real-Time Visual Perception',
    category: 'Vision',
    description: 'Sub-30ms multi-modal neural models synthesizing video streams for industrial robotic guidance and defect detection.',
    position: [1.8, -1.5, 0.5],
    metrics: {
      latency: '22.0ms',
      throughput: '120 FPS',
      accuracy: '99.6%',
    },
    details: {
      stack: ['YOLOv10', 'CLIP-ViT', 'ONNX Runtime', 'CUDA/C++'],
      useCase: 'High-speed assembly line QA inspection & autonomous spatial tracking.',
      impact: 'Reduced anomaly escape rate by 4.2x across global manufacturing plants.',
    },
  },
  {
    id: 'enterprise-rag',
    label: 'Hybrid Vector / Graph RAG',
    category: 'Strategy',
    description: 'Dual-tier knowledge synthesis merging Milvus vector embeddings with Neo4j entity graphs for zero-hallucination factual recall.',
    position: [-1.9, -1.3, -0.2],
    metrics: {
      latency: '31.5ms',
      throughput: '1,800 qps',
      accuracy: '99.9%',
    },
    details: {
      stack: ['Neo4j', 'Milvus', 'BGE-Large', 'Cohere Rerank'],
      useCase: 'Mission-critical regulatory compliance search & financial advisory auditing.',
      impact: '100% auditable citation provenance with 0 reported hallucinations.',
    },
  },
  {
    id: 'quantum-evals',
    label: 'Synthetic Data & Alignment',
    category: 'Strategy',
    description: 'Automated LLM-as-a-judge alignment harness generating synthetic adversarial benchmarks and DPO/RLAIF pipelines.',
    position: [0.0, 2.3, -1.0],
    metrics: {
      latency: '45ms',
      throughput: '920 evals/s',
      accuracy: '97.8%',
    },
    details: {
      stack: ['PyTorch', 'Deepspeed', 'DPO', 'Argilla'],
      useCase: 'Continuous alignment drift detection and synthetic distillation.',
      impact: 'Tripled benchmark iteration frequency with 10x cost reduction.',
    },
  },
];
