package com.ygorfagundes.ginou;

import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import org.json.JSONObject;

/**
 * The Lock Screen countdown: an ongoing notification whose chronometer counts down on its own,
 * with −/+ and Skip buttons, promoted to a Live Update (status bar chip, Samsung Now Bar) on Android 16.
 * An exact alarm at the end time switches it to "Ready" and alerts.
 */
public final class RestNotifier {
    static final int ID = 4201;
    static final String CH_LIVE = "rest_live";
    static final String CH_DONE = "rest_done";
    static final String CH_DONE_QUIET = "rest_done_quiet";
    static final String CH_DONE_SILENT = "rest_done_silent";
    static final int CORAL = 0xFFEA6113;

    private RestNotifier() {}

    static void channels(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (nm == null) return;
        if (nm.getNotificationChannel(CH_LIVE) == null) {
            NotificationChannel live = new NotificationChannel(CH_LIVE, "Rest timer", NotificationManager.IMPORTANCE_DEFAULT);
            live.setDescription("Countdown on the Lock Screen while you rest");
            live.setSound(null, null);
            live.enableVibration(false);
            live.setShowBadge(false);
            live.setLockscreenVisibility(android.app.Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(live);
        }
        if (nm.getNotificationChannel(CH_DONE) == null) {
            NotificationChannel d = new NotificationChannel(CH_DONE, "Rest finished", NotificationManager.IMPORTANCE_HIGH);
            d.setDescription("Sound and vibration when rest ends");
            d.setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION),
                    new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION_EVENT).build());
            d.enableVibration(true);
            d.setVibrationPattern(new long[]{0, 180, 90, 180});
            d.setLockscreenVisibility(android.app.Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(d);
        }
        if (nm.getNotificationChannel(CH_DONE_QUIET) == null) {
            NotificationChannel q = new NotificationChannel(CH_DONE_QUIET, "Rest finished (vibrate only)", NotificationManager.IMPORTANCE_HIGH);
            q.setSound(null, null);
            q.enableVibration(true);
            q.setVibrationPattern(new long[]{0, 180, 90, 180});
            nm.createNotificationChannel(q);
        }
        if (nm.getNotificationChannel(CH_DONE_SILENT) == null) {
            NotificationChannel z = new NotificationChannel(CH_DONE_SILENT, "Rest finished (silent)", NotificationManager.IMPORTANCE_DEFAULT);
            z.setSound(null, null);
            z.enableVibration(false);
            nm.createNotificationChannel(z);
        }
    }

    static PendingIntent action(Context c, String a, int code) {
        Intent i = new Intent(c, RestReceiver.class).setAction(a);
        return PendingIntent.getBroadcast(c, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static PendingIntent open(Context c) {
        Intent i = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        if (i == null) i = new Intent(c, MainActivity.class);
        i.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_REORDER_TO_FRONT);
        return PendingIntent.getActivity(c, 0, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static String clock(int s) { return (s / 60) + ":" + String.format(java.util.Locale.US, "%02d", s % 60); }

    static String join(String a, String b) {
        if (a == null || a.isEmpty()) return b == null ? "" : b;
        if (b == null || b.isEmpty()) return a;
        return a + " · " + b;
    }

    /** End time of the rest whose "Ready" alert has been posted with sound or vibration. */
    private static volatile long alertedEnd = 0;

    public static void render(Context c, JSONObject s, boolean alert) {
        NotificationManagerCompat nm = NotificationManagerCompat.from(c);
        channels(c);
        if (s == null) { nm.cancel(ID); alarm(c, null); return; }

        boolean paused = s.optBoolean("paused");
        long end = (long) s.optDouble("end", 0);
        int left = RestEngine.left(s);
        boolean ready = !paused && left == 0;
        String ex = s.optString("exercise", "Rest");
        String setT = s.optString("setText", "");
        String next = s.optString("nextText", "");
        int step = s.optInt("step", 15);

        // The "Ready" alert for this rest is already up: posting it again without sound would cut the sound short.
        if (ready && !alert && end > 0 && end == alertedEnd) { alarm(c, null); return; }
        alertedEnd = ready && alert ? end : 0;

        String ch = CH_LIVE;
        if (ready) {
            boolean sound = s.optBoolean("sound", true), vib = s.optBoolean("vibrate", true);
            ch = !alert ? CH_DONE_SILENT : sound ? CH_DONE : vib ? CH_DONE_QUIET : CH_DONE_SILENT;
        }

        NotificationCompat.Builder b = new NotificationCompat.Builder(c, ch)
                .setSmallIcon(R.drawable.ic_stat_ginou)
                .setColor(CORAL)
                .setContentIntent(open(c))
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setOnlyAlertOnce(!alert)
                .setSilent(!alert);

        if (ready) {
            b.setContentTitle("Ready for your next set")
             .setContentText(next.isEmpty() ? ex : next)
             .setCategory(NotificationCompat.CATEGORY_REMINDER)
             .setPriority(alert ? NotificationCompat.PRIORITY_HIGH : NotificationCompat.PRIORITY_DEFAULT)
             .setOngoing(false)
             .setAutoCancel(true)
             .setTimeoutAfter(180000)
             .setDeleteIntent(action(c, RestReceiver.SKIP, 5))
             .addAction(0, "+" + step + " s", action(c, RestReceiver.ADD, 1))
             .addAction(0, "Done", action(c, RestReceiver.SKIP, 4));
        } else {
            b.setContentTitle((paused ? "Paused · " : "Resting · ") + ex)
             .setContentText(join(setT, next))
             .setCategory(NotificationCompat.CATEGORY_STOPWATCH)
             .setPriority(NotificationCompat.PRIORITY_DEFAULT)
             .setOngoing(true)
             .setAutoCancel(false);
            if (paused) {
                b.setShowWhen(false).setUsesChronometer(false).setSubText(clock(left) + " left");
                b.addAction(0, "Resume", action(c, RestReceiver.TOGGLE, 3))
                 .addAction(0, "Skip", action(c, RestReceiver.SKIP, 4));
            } else {
                b.setShowWhen(true).setWhen(end).setUsesChronometer(true).setChronometerCountDown(true);
                b.addAction(0, "−" + step, action(c, RestReceiver.SUB, 2))
                 .addAction(0, "+" + step, action(c, RestReceiver.ADD, 1))
                 .addAction(0, "Skip", action(c, RestReceiver.SKIP, 4));
            }
            // Android 16 Live Update: countdown chip in the status bar and Samsung's Now Bar.
            b.getExtras().putBoolean("android.requestPromotedOngoing", true);
        }
        try { nm.notify(ID, b.build()); } catch (SecurityException ignored) {}
        alarm(c, ready || paused ? null : s);
    }

    static void alarm(Context c, JSONObject s) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        PendingIntent pi = action(c, RestReceiver.END, 9);
        am.cancel(pi);
        if (s == null) return;
        long end = (long) s.optDouble("end", 0);
        if (end <= System.currentTimeMillis()) return;
        try {
            if (Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms()) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, end, pi);
            } else {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, end, pi);
            }
        } catch (SecurityException e) {
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, end, pi);
        }
    }
}
