package com.mtuyar.takiple;

import android.media.MediaScannerConnection;
import android.net.Uri;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Kaydedilen Excel/PDF/yedek dosyalarını Android medya dizinine bildirir.
 * Böylece dosyalar "Dosyalar" uygulamasında ve dosya seçicinin "Son"/"Belgeler"
 * bölümlerinde hemen görünür.
 */
@CapacitorPlugin(name = "MediaScanner")
public class MediaScannerPlugin extends Plugin {

    @PluginMethod
    public void scan(PluginCall call) {
        String path = call.getString("path");
        if (path == null || path.isEmpty()) {
            call.reject("path gerekli");
            return;
        }
        if (path.startsWith("file://")) {
            path = Uri.parse(path).getPath();
        }
        MediaScannerConnection.scanFile(getContext(), new String[] { path }, null, (scannedPath, uri) -> {
            JSObject ret = new JSObject();
            ret.put("path", scannedPath);
            ret.put("uri", uri != null ? uri.toString() : null);
            call.resolve(ret);
        });
    }
}
