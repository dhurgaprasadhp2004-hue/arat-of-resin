package com.aratofresin.owner;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

public class OwnerActivity extends Activity {
    private static final String OWNER_URL = "https://dhurgaprasadhp2004-hue.github.io/arat-of-resin/?owner=1&ownerApp=1";
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        webView = new WebView(this);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(true);
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return openExternalIfNeeded(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return openExternalIfNeeded(Uri.parse(url));
            }
        });

        if (!handleAuthReturn(getIntent())) webView.loadUrl(OWNER_URL);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleAuthReturn(intent);
    }

    private boolean handleAuthReturn(Intent intent) {
        Uri callback = intent == null ? null : intent.getData();
        if (callback == null || !"aratofresin".equalsIgnoreCase(callback.getScheme()) || !"owner-auth".equalsIgnoreCase(callback.getHost())) return false;

        Uri.Builder destination = Uri.parse(OWNER_URL).buildUpon();
        for (String name : callback.getQueryParameterNames()) {
            for (String value : callback.getQueryParameters(name)) destination.appendQueryParameter(name, value);
        }
        if (callback.getEncodedFragment() != null) destination.encodedFragment(callback.getEncodedFragment());
        webView.loadUrl(destination.build().toString());
        return true;
    }

    private boolean openExternalIfNeeded(Uri uri) {
        String scheme = uri.getScheme();
        String host = uri.getHost();
        if ("https".equalsIgnoreCase(scheme) && "dhurgaprasadhp2004-hue.github.io".equalsIgnoreCase(host)) return false;
        if ("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme) || "whatsapp".equalsIgnoreCase(scheme)) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, uri));
            } catch (ActivityNotFoundException exception) {
                Toast.makeText(this, "No app is available to open this link.", Toast.LENGTH_SHORT).show();
            }
            return true;
        }
        return false;
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) webView.destroy();
        super.onDestroy();
    }
}
