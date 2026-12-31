package studio.drakeole.jeu;
import android.app.Activity;
import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;

public class MainActivity extends Activity {
  private WebView web;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    build();
  }

  private void build() {
    web = new WebView(this);
    web.setBackgroundColor(Color.rgb(27, 42, 74));
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    web.setVerticalScrollBarEnabled(false);
    web.setHorizontalScrollBarEnabled(false);
    web.setLongClickable(true);
    web.setOnLongClickListener(new View.OnLongClickListener() { public boolean onLongClick(View v) { return true; } });
    web.setHapticFeedbackEnabled(false);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setAllowFileAccess(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setTextZoom(100);
    s.setSupportZoom(false);
    web.setWebChromeClient(new WebChromeClient());
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
        ((ViewGroup) v.getParent()).removeView(v); v.destroy(); build(); return true;
      }
      @Override public boolean shouldOverrideUrlLoading(WebView v, String url) { return true; }
    });
    web.addJavascriptInterface(new Pont(this), "Android");
    setContentView(web);
    web.loadUrl("file:///android_asset/index.html");
    immersive();
  }

  private void immersive() {
    getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
      | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
      | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }

  private void js(String code) { if (web != null) web.evaluateJavascript(code, null); }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) immersive(); }
  @Override protected void onPause() { js("window.__pause&&window.__pause()"); super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); immersive(); js("window.__resume&&window.__resume()"); }
  @Override public void onBackPressed() { js("window.__back&&window.__back()"); }
  @Override protected void onDestroy() { if (web != null) { web.destroy(); web = null; } super.onDestroy(); }

  public static class Pont {
    private final MainActivity a; private final SharedPreferences p;
    Pont(MainActivity a) { this.a = a; p = a.getSharedPreferences("drakeole", Context.MODE_PRIVATE); }
    @JavascriptInterface public void save(String d) { String old = p.getString("s", null); SharedPreferences.Editor e = p.edit(); if (old != null) e.putString("bak", old); e.putString("s", d).apply(); }
    @JavascriptInterface public String load() { return p.getString("s", ""); }
    @JavascriptInterface public String backup() { return p.getString("bak", ""); }
    @JavascriptInterface public void quit() { a.runOnUiThread(new Runnable() { public void run() { a.moveTaskToBack(true); } }); }
    @JavascriptInterface public void vibrate(int ms) {
      try {
        Vibrator v = (Vibrator) a.getSystemService(Context.VIBRATOR_SERVICE);
        if (v == null || !v.hasVibrator()) return;
        if (android.os.Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createOneShot(Math.max(1, Math.min(ms, 400)), 90)); else v.vibrate(ms);
      } catch (Exception e) { }
    }
  }
}
