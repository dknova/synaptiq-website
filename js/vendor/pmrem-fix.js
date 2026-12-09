/* three r128: PMREMGenerator.fromScene renders black here, so every PBR model lost its reflections and lit as a silhouette.
   Render the scene to a cube target with CubeCamera, then prefilter that instead. */
(function () {
  var T = window.THREE;
  if (!T || !T.PMREMGenerator) return;
  var P = T.PMREMGenerator.prototype;
  P.fromScene = function (scene) {
    var r = this._renderer,
      rt = new T.WebGLCubeRenderTarget(256, {
        type: T.HalfFloatType,
        format: T.RGBAFormat,
        generateMipmaps: false,
        minFilter: T.LinearFilter,
        magFilter: T.LinearFilter,
      }),
      cc = new T.CubeCamera(0.1, 100, rt);
    var tm = r.toneMapping,
      en = r.outputEncoding,
      sh = r.shadowMap.enabled;
    r.toneMapping = T.NoToneMapping;
    r.outputEncoding = T.LinearEncoding;
    r.shadowMap.enabled = false;
    cc.update(r, scene);
    r.toneMapping = tm;
    r.outputEncoding = en;
    r.shadowMap.enabled = sh;
    var out = this.fromCubemap(rt.texture);
    rt.dispose();
    return out;
  };
})();
