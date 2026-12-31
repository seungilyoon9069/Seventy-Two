package kr.castle.game;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Insets;
import android.graphics.Rect;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.view.ViewGroup;
import android.view.ViewTreeObserver;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;

/** 캐슬: 게임 주소를 전체 화면으로 여는 앱. 게임이 업데이트되면 앱도 저절로 새 버전이 된다. */
public class MainActivity extends Activity {
    static final String HOST = "seungilyoon9069.github.io";
    static final String BASE = "/Seventy-Two/";
    static final String GAME = "https://" + HOST + BASE + "demon/";
    static final String KEY = "72demon-save-v1";

    private FrameLayout root;
    private WebView web;
    private View custom;
    private WebChromeClient.CustomViewCallback customCb;
    private long backAt;
    private final Handler h = new Handler(Looper.getMainLooper());
    private final Runnable keepTick = new Runnable() {
        @Override public void run() { keep(); h.postDelayed(this, 60000); }
    };

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        Window w = getWindow();
        w.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        w.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = w.getAttributes();
            p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            w.setAttributes(p);
        }
        setVolumeControlStream(android.media.AudioManager.STREAM_MUSIC);
        applyDir(getPreferences(MODE_PRIVATE).getString("dir", "auto"));
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(11, 14, 26));
        setContentView(root);
        watchKeyboard();
        makeWeb();
        web.loadUrl(GAME);
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void makeWeb() {
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(11, 14, 26));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setTextZoom(100);
        s.setUserAgentString(s.getUserAgentString() + " CastleApp/1");
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());
        root.addView(web, 0, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    }

    private class Client extends WebViewClient {
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            if (!r.isForMainFrame()) return false;
            Uri u = r.getUrl();
            String sc = u.getScheme();
            if ("castleapp".equals(sc)) {
                if ("dir".equals(u.getHost()) && u.getLastPathSegment() != null) {
                    String d = u.getLastPathSegment();
                    getPreferences(MODE_PRIVATE).edit().putString("dir", d).apply();
                    applyDir(d);
                }
                return true;
            }
            if ("https".equals(sc) && HOST.equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith(BASE)) return false;
            openOutside(u);
            return true;
        }

        @Override public void onPageFinished(WebView v, String url) {
            if (url != null && url.startsWith(GAME)) { restore(); h.removeCallbacks(keepTick); h.postDelayed(keepTick, 60000); }
        }

        @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
            if (!r.isForMainFrame()) return;
            v.loadDataWithBaseURL(null, "<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width'><body style='margin:0;height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0b0e1a;color:#f3dfae;font:18px sans-serif;text-align:center'><p>인터넷 연결을 확인해 줘</p><a href='" + GAME + "' style='padding:14px 26px;background:#c99d56;color:#1a120a;text-decoration:none;font-weight:bold'>다시 열기</a>", "text/html", "utf-8", null);
        }

        /* 메모리가 모자라 화면이 꺼지면 앱이 죽지 않고 게임을 다시 연다 */
        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            hideCustom();
            root.removeView(v);
            v.destroy();
            makeWeb();
            web.loadUrl(GAME);
            return true;
        }
    }

    private class Chrome extends WebChromeClient {
        @Override public void onShowCustomView(View v, CustomViewCallback cb) {
            if (custom != null) { cb.onCustomViewHidden(); return; }
            custom = v;
            customCb = cb;
            root.addView(v, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
            web.setVisibility(View.INVISIBLE);
        }
        @Override public void onHideCustomView() { hideCustom(); }
    }

    private void hideCustom() {
        if (custom == null) return;
        root.removeView(custom);
        custom = null;
        if (web != null) web.setVisibility(View.VISIBLE);
        if (customCb != null) customCb.onCustomViewHidden();
        customCb = null;
        hideBars();
    }

    private void openOutside(Uri u) {
        try {
            Intent i;
            if ("intent".equals(u.getScheme())) {
                i = Intent.parseUri(u.toString(), Intent.URI_INTENT_SCHEME);
                i.setComponent(null);
                i.setSelector(null);
            } else if ("https".equals(u.getScheme()) || "http".equals(u.getScheme())) {
                i = new Intent(Intent.ACTION_VIEW, u);
            } else return;
            i.addCategory(Intent.CATEGORY_BROWSABLE);
            String fb = i.getStringExtra("browser_fallback_url");
            try { startActivity(i); }
            catch (Exception e) {
                if (fb != null && fb.startsWith("https://")) startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(fb)));
            }
        } catch (Exception e) { /* 열 앱이 없으면 그대로 둔다 */ }
    }

    private void applyDir(String d) {
        setRequestedOrientation("land".equals(d) ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
            : "port".equals(d) ? ActivityInfo.SCREEN_ORIENTATION_PORTRAIT : ActivityInfo.SCREEN_ORIENTATION_FULL_USER);
    }

    /* 글자판이 올라오면 그만큼 게임 화면을 줄여 입력칸이 가려지지 않게 한다 */
    private void watchKeyboard() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
                @Override public WindowInsets onApplyWindowInsets(View v, WindowInsets in) {
                    int k = in.isVisible(WindowInsets.Type.ime()) ? in.getInsets(WindowInsets.Type.ime()).bottom : 0;
                    root.setPadding(0, 0, 0, k);
                    return new WindowInsets.Builder(in).setInsets(WindowInsets.Type.ime(), Insets.NONE).build();
                }
            });
        } else {
            root.getViewTreeObserver().addOnGlobalLayoutListener(new ViewTreeObserver.OnGlobalLayoutListener() {
                @Override public void onGlobalLayout() {
                    Rect r = new Rect();
                    root.getWindowVisibleDisplayFrame(r);
                    int[] at = new int[2];
                    root.getLocationOnScreen(at);
                    int k = at[1] + root.getHeight() - r.bottom;
                    if (k < root.getHeight() * 0.18) k = 0;
                    if (root.getPaddingBottom() != k) root.setPadding(0, 0, 0, k);
                }
            });
        }
    }

    private void hideBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                c.hide(WindowInsets.Type.systemBars());
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) hideBars(); }
    @Override public void onConfigurationChanged(Configuration c) { super.onConfigurationChanged(c); hideBars(); }

    /* 저장을 앱 안에도 한 벌 더 둔다. 휴대폰의 구글 백업이 켜져 있으면 이 파일이 함께 백업된다 */
    private File saveFile() { return new File(getFilesDir(), "save.txt"); }

    private void keep() {
        if (web == null) return;
        web.evaluateJavascript("(function(){try{return localStorage.getItem('" + KEY + "')}catch(e){return null}})()", new ValueCallback<String>() {
            @Override public void onReceiveValue(String v) {
                if (v == null || v.length() < 200 || v.charAt(0) != '"') return;
                File t = new File(getFilesDir(), "save.tmp");
                try {
                    FileOutputStream o = new FileOutputStream(t);
                    try { o.write(v.getBytes("UTF-8")); o.getFD().sync(); } finally { o.close(); }
                    t.renameTo(saveFile());
                } catch (Exception e) { /* 다음에 다시 남긴다 */ }
            }
        });
    }

    private void restore() {
        final File f = saveFile();
        if (!f.exists()) return;
        web.evaluateJavascript("(function(){try{return localStorage.getItem('" + KEY + "')||localStorage.getItem('" + KEY + "-gone')?1:0}catch(e){return 1}})()", new ValueCallback<String>() {
            @Override public void onReceiveValue(String v) {
                if (!"0".equals(v)) return;
                try {
                    ByteArrayOutputStream o = new ByteArrayOutputStream();
                    FileInputStream in = new FileInputStream(f);
                    try { byte[] b = new byte[65536]; int n; while ((n = in.read(b)) > 0) o.write(b, 0, n); } finally { in.close(); }
                    String s = o.toString("UTF-8");
                    if (s.length() < 200 || s.charAt(0) != '"') return;
                    web.evaluateJavascript("(function(){try{localStorage.setItem('" + KEY + "'," + s + ");location.reload()}catch(e){}})()", null);
                } catch (Exception e) { /* 되살리지 못하면 그대로 시작한다 */ }
            }
        });
    }

    @Override protected void onPause() {
        keep();
        h.removeCallbacks(keepTick);
        web.onPause();
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        web.onResume();
        hideBars();
        h.removeCallbacks(keepTick);
        h.postDelayed(keepTick, 60000);
    }

    @Override protected void onDestroy() {
        h.removeCallbacksAndMessages(null);
        if (web != null) { root.removeView(web); web.destroy(); web = null; }
        super.onDestroy();
    }

    /* 뒤로 단추: 열린 창부터 닫고, 닫을 것이 없으면 두 번 눌러 나간다 */
    @SuppressLint("GestureBackNavigation")
    @Override public void onBackPressed() {
        if (custom != null) { hideCustom(); return; }
        web.evaluateJavascript("window.appBack?appBack():0", new ValueCallback<String>() {
            @Override public void onReceiveValue(String v) {
                if ("1".equals(v)) return;
                long n = System.currentTimeMillis();
                if (n - backAt < 2200) { moveTaskToBack(true); return; }
                backAt = n;
                Toast.makeText(MainActivity.this, "한 번 더 누르면 나간다", Toast.LENGTH_SHORT).show();
            }
        });
    }
}
