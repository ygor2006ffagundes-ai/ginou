package com.ygorfagundes.ginou;

import android.content.Context;
import android.content.Intent;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

/** Writes finished Ginou workouts to Health Connect (built into Android 14 and newer). Write only. */
@CapacitorPlugin(
    name = "Health",
    permissions = {
        @Permission(alias = "exercise", strings = { "android.permission.health.WRITE_EXERCISE" }),
        @Permission(alias = "calories", strings = { "android.permission.health.WRITE_ACTIVE_CALORIES_BURNED" }),
        @Permission(alias = "distance", strings = { "android.permission.health.WRITE_DISTANCE" })
    }
)
public class HealthPlugin extends Plugin {
    private static final String[] ALIASES = { "exercise", "calories", "distance" };

    private boolean has(String alias) { return getPermissionState(alias) == PermissionState.GRANTED; }

    private boolean available() { return Build.VERSION.SDK_INT >= 34 && HealthStore.available(getContext()); }

    @PluginMethod
    public void status(PluginCall call) {
        JSObject o = new JSObject();
        o.put("platform", "android");
        o.put("available", available());
        if (Build.VERSION.SDK_INT < 34) o.put("reason", "version");
        // Workouts are what matters; calories and distance are added only when they are allowed too.
        o.put("permission", !available() ? "denied" : has("exercise") ? "granted"
                : getPermissionState("exercise") == PermissionState.DENIED ? "denied" : "prompt");
        o.put("calories", available() && has("calories"));
        o.put("distance", available() && has("distance"));
        call.resolve(o);
    }

    @PluginMethod
    public void requestPermission(PluginCall call) {
        if (!available()) { status(call); return; }
        requestPermissionForAliases(ALIASES, call, "permissionDone");
    }

    @PermissionCallback
    private void permissionDone(PluginCall call) { status(call); }

    @PluginMethod
    public void saveWorkout(PluginCall call) {
        if (!available() || !has("exercise")) { call.reject("Health Connect access is off"); return; }
        String id = call.getString("id");
        JSObject d = call.getData();
        long start = d.optLong("start", 0), end = d.optLong("end", 0);
        if (id == null || start <= 0 || end <= start) { call.reject("Missing workout time"); return; }
        HealthStore.save(getContext(), id, call.getInt("rev", 1), call.getString("kind", "strength"), call.getString("title", "Workout"),
                start, end,
                has("calories") ? d.optDouble("kcal", 0) : 0, has("distance") ? d.optDouble("meters", 0) : 0,
                has("calories"), has("distance"), done(call));
    }

    @PluginMethod
    public void deleteWorkout(PluginCall call) {
        if (!available() || !has("exercise")) { call.reject("Health Connect access is off"); return; }
        String id = call.getString("id");
        if (id == null) { call.reject("Missing id"); return; }
        HealthStore.delete(getContext(), id, has("calories"), has("distance"), done(call));
    }

    /** Reads back one of Ginou's own workouts (used by the automatic test). */
    @PluginMethod
    public void check(PluginCall call) {
        if (!available()) { call.reject("Health Connect is not available"); return; }
        HealthStore.find(getContext(), call.getString("id", ""), done(call));
    }

    @PluginMethod
    public void openSettings(PluginCall call) {
        Context c = getContext();
        Intent i = new Intent("android.health.connect.action.MANAGE_HEALTH_PERMISSIONS")
                .putExtra(Intent.EXTRA_PACKAGE_NAME, c.getPackageName()).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try { c.startActivity(i); } catch (Exception e) {
            try { c.startActivity(new Intent("android.health.connect.action.HEALTH_HOME_SETTINGS").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception ignored) {}
        }
        call.resolve();
    }

    interface Done { void ok(JSObject o); void fail(String m); }

    private Done done(PluginCall call) {
        return new Done() {
            public void ok(JSObject o) { call.resolve(o); }
            public void fail(String m) { call.reject(m == null ? "Health Connect error" : m); }
        };
    }
}
