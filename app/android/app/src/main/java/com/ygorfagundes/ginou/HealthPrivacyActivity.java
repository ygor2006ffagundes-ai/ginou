package com.ygorfagundes.ginou;

import android.app.Activity;
import android.os.Bundle;
import android.widget.ScrollView;
import android.widget.TextView;

/** Shown when you tap the privacy link in Health Connect's permission screen. Android requires it. */
public class HealthPrivacyActivity extends Activity {
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        int p = Math.round(24 * getResources().getDisplayMetrics().density);
        TextView t = new TextView(this);
        t.setPadding(p, p * 3, p, p * 2);
        t.setTextSize(17);
        t.setLineSpacing(0, 1.35f);
        t.setTextColor(0xFFF5F3F0);
        t.setText("How Ginou uses Health Connect\n\n"
                + "Ginou only writes. When you finish a workout, it saves the workout's type, name, start and end time, and, if you allow it, the estimated active calories and the distance.\n\n"
                + "Ginou does not read your health data.\n\n"
                + "Your workouts stay on this phone. Ginou has no account and does not send them to a server.\n\n"
                + "If you edit or delete a workout in Ginou while sync is on, its entry in Health Connect changes too. Turn sync off any time in Ginou under Profile, or remove access in Health Connect.");
        ScrollView s = new ScrollView(this);
        s.setBackgroundColor(0xFF121110);
        s.addView(t);
        setContentView(s);
    }
}
