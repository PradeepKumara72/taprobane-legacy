export interface NodeData {
  id: string;
  label: string;
  category: 'LLM' | 'Vision' | 'Agentic' | 'Strategy';
  description: string;
  position: [number, number, number];
  metrics: {
    latency: string;
    throughput: string;
    accuracy: string;
  };
  details?: {
    stack: string[];
    useCase: string;
    impact: string;
  };
}

export interface ConsultantData {
  name: string;
  title: string;
  specialization: string;
  availableForHire: boolean;
  stats: {
    label: string;
    value: string;
  }[];
}
