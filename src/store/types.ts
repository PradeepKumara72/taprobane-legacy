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

export interface PortfolioState {
  // Selection & Hover
  selectedNodeId: string | null;
  hoveredNodeId: string | null;

  // Camera & Vector Telemetry
  targetLookAt: [number, number, number];
  targetPosition: [number, number, number];

  // Graphic & Performance Options
  dpr: number;
  lowPowerMode: boolean;

  // Action Handlers
  actions: {
    selectNode: (id: string | null) => void;
    hoverNode: (id: string | null) => void;
    setCameraFocus: (position: [number, number, number], lookAt: [number, number, number]) => void;
    resetCamera: () => void;
    setLowPowerMode: (enabled: boolean) => void;
  };
}
