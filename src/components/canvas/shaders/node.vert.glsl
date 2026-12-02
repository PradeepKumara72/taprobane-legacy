uniform float uTime;
uniform float uDisplacement;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  
  // Subtle geometric vertex undulation
  vec3 pos = position;
  float wave = sin(pos.y * 4.0 + uTime * 2.0) * cos(pos.x * 4.0 + uTime * 1.5);
  pos += normal * wave * uDisplacement;
  
  vPosition = pos;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
