uniform float uTime;
uniform vec3 uColor;
uniform vec3 uGlowColor;
uniform float uSelected;
uniform float uHovered;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

void main() {
  // Fresnel edge rim calculation
  vec3 viewDirection = normalize(-vPosition);
  float fresnel = 1.0 - max(dot(viewDirection, vNormal), 0.0);
  fresnel = pow(fresnel, 2.5);

  // Pulse modulation based on selection/hover state
  float pulseSpeed = uSelected > 0.5 ? 4.0 : (uHovered > 0.5 ? 3.0 : 1.2);
  float pulse = sin(uTime * pulseSpeed) * 0.25 + 0.75;

  vec3 baseColor = uColor;
  vec3 emission = mix(uGlowColor, vec3(1.0), fresnel * 0.5);

  vec3 finalColor = baseColor + (emission * fresnel * pulse);

  if (uSelected > 0.5) {
    finalColor += uGlowColor * 0.6;
  } else if (uHovered > 0.5) {
    finalColor += uGlowColor * 0.3;
  }

  gl_FragColor = vec4(finalColor, 0.95);
}
