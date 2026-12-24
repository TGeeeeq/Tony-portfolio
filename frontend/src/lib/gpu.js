// A continuously moving scene only makes sense with a real graphics card.
// Browsers without one draw WebGL on the processor and freeze the page.
// Add ?3d to the address to run the scene anyway.
export const forced3d = new URLSearchParams(window.location.search).has('3d');

export function hasGpu() {
  if (forced3d) return true;
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(name);
  } catch {
    return false;
  }
}
