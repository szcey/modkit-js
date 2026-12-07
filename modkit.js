globalThis.__MODKIT__ = true;
try {
  var t = globalThis.nativeModuleProxy && globalThis.nativeModuleProxy.ToastAndroid;
  if (t && t.show) t.show("MODKIT JS yuklendi", 1);
} catch (e) {}
