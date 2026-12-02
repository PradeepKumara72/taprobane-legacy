import * as THREE from 'three';

export function lerp(start: number, end: number, t: number): number {
  return start * (1 - t) + end * t;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function damp(
  current: number,
  target: number,
  smoothing: number,
  delta: number
): number {
  return lerp(current, target, 1 - Math.exp(-smoothing * delta));
}

export function calculateDistance(
  p1: [number, number, number],
  p2: [number, number, number]
): number {
  const dx = p1[0] - p2[0];
  const dy = p1[1] - p2[1];
  const dz = p1[2] - p2[2];
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
