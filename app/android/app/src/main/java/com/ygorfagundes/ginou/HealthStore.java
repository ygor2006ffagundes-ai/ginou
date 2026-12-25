package com.ygorfagundes.ginou;

import android.content.Context;
import android.health.connect.HealthConnectException;
import android.health.connect.HealthConnectManager;
import android.health.connect.InsertRecordsResponse;
import android.health.connect.ReadRecordsRequestUsingIds;
import android.health.connect.ReadRecordsResponse;
import android.health.connect.RecordIdFilter;
import android.health.connect.datatypes.ActiveCaloriesBurnedRecord;
import android.health.connect.datatypes.Device;
import android.health.connect.datatypes.DistanceRecord;
import android.health.connect.datatypes.ExerciseSessionRecord;
import android.health.connect.datatypes.ExerciseSessionType;
import android.health.connect.datatypes.Metadata;
import android.health.connect.datatypes.Record;
import android.health.connect.datatypes.units.Energy;
import android.health.connect.datatypes.units.Length;
import android.os.Build;
import android.os.OutcomeReceiver;
import androidx.annotation.RequiresApi;
import com.getcapacitor.JSObject;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

/** The Health Connect calls, kept apart so older Android versions never load them. */
@RequiresApi(34)
final class HealthStore {
    private HealthStore() {}

    static HealthConnectManager manager(Context c) { return c.getSystemService(HealthConnectManager.class); }

    static boolean available(Context c) { try { return manager(c) != null; } catch (Throwable t) { return false; } }

    static int type(String kind) {
        switch (kind) {
            case "running": return ExerciseSessionType.EXERCISE_SESSION_TYPE_RUNNING;
            case "walking": return ExerciseSessionType.EXERCISE_SESSION_TYPE_WALKING;
            case "hiking": return ExerciseSessionType.EXERCISE_SESSION_TYPE_HIKING;
            case "cycling": return ExerciseSessionType.EXERCISE_SESSION_TYPE_BIKING_STATIONARY;
            case "rowing": return ExerciseSessionType.EXERCISE_SESSION_TYPE_ROWING_MACHINE;
            case "swimming": return ExerciseSessionType.EXERCISE_SESSION_TYPE_SWIMMING_POOL;
            case "stairs": return ExerciseSessionType.EXERCISE_SESSION_TYPE_STAIR_CLIMBING_MACHINE;
            case "elliptical": return ExerciseSessionType.EXERCISE_SESSION_TYPE_ELLIPTICAL;
            case "hiit": return ExerciseSessionType.EXERCISE_SESSION_TYPE_HIGH_INTENSITY_INTERVAL_TRAINING;
            case "mobility": return ExerciseSessionType.EXERCISE_SESSION_TYPE_STRETCHING;
            case "strength": case "core": return ExerciseSessionType.EXERCISE_SESSION_TYPE_STRENGTH_TRAINING;
            default: return ExerciseSessionType.EXERCISE_SESSION_TYPE_OTHER_WORKOUT;
        }
    }

    /** The same id with a higher revision replaces what was there, so an edited workout is never doubled. */
    private static Metadata meta(String id, int rev) {
        return new Metadata.Builder().setClientRecordId(id).setClientRecordVersion(rev)
                .setRecordingMethod(Metadata.RECORDING_METHOD_ACTIVELY_RECORDED)
                .setDevice(new Device.Builder().setManufacturer(Build.MANUFACTURER).setModel(Build.MODEL).setType(Device.DEVICE_TYPE_PHONE).build())
                .build();
    }

    static void save(Context c, String id, int rev, String kind, String title, long start, long end, double kcal, double meters,
                     boolean mayCalories, boolean mayDistance, HealthPlugin.Done done) {
        try {
            Instant a = Instant.ofEpochMilli(start), b = Instant.ofEpochMilli(end);
            List<Record> rs = new ArrayList<>();
            rs.add(new ExerciseSessionRecord.Builder(meta(id, rev), a, b, type(kind)).setTitle(title).build());
            if (kcal > 0) rs.add(new ActiveCaloriesBurnedRecord.Builder(meta(id + "-kcal", rev), a, b, Energy.fromCalories(kcal * 1000)).build());
            if (meters > 0) rs.add(new DistanceRecord.Builder(meta(id + "-dist", rev), a, b, Length.fromMeters(meters)).build());
            manager(c).insertRecords(rs, c.getMainExecutor(), new OutcomeReceiver<InsertRecordsResponse, HealthConnectException>() {
                @Override public void onResult(InsertRecordsResponse r) {
                    // an edit can take the calories or the distance away: remove the old value too
                    if (rev > 1 && kcal <= 0 && mayCalories) drop(c, ActiveCaloriesBurnedRecord.class, id + "-kcal");
                    if (rev > 1 && meters <= 0 && mayDistance) drop(c, DistanceRecord.class, id + "-dist");
                    done.ok(new JSObject().put("saved", true).put("calories", kcal > 0).put("distance", meters > 0));
                }
                @Override public void onError(HealthConnectException e) { done.fail(e.getMessage()); }
            });
        } catch (Exception e) { done.fail(e.getMessage()); }
    }

    private static void drop(Context c, Class<? extends Record> t, String id) {
        try {
            List<RecordIdFilter> f = new ArrayList<>();
            f.add(RecordIdFilter.fromClientRecordId(t, id));
            manager(c).deleteRecords(f, c.getMainExecutor(), new OutcomeReceiver<Void, HealthConnectException>() {
                @Override public void onResult(Void v) {}
                @Override public void onError(HealthConnectException e) {}
            });
        } catch (Exception ignored) {}
    }

    static void delete(Context c, String id, boolean mayCalories, boolean mayDistance, HealthPlugin.Done done) {
        try {
            List<RecordIdFilter> f = new ArrayList<>();
            f.add(RecordIdFilter.fromClientRecordId(ExerciseSessionRecord.class, id));
            manager(c).deleteRecords(f, c.getMainExecutor(), new OutcomeReceiver<Void, HealthConnectException>() {
                @Override public void onResult(Void v) {
                    if (mayCalories) drop(c, ActiveCaloriesBurnedRecord.class, id + "-kcal");
                    if (mayDistance) drop(c, DistanceRecord.class, id + "-dist");
                    done.ok(new JSObject().put("deleted", true));
                }
                @Override public void onError(HealthConnectException e) { done.fail(e.getMessage()); }
            });
        } catch (Exception e) { done.fail(e.getMessage()); }
    }

    static void find(Context c, String id, HealthPlugin.Done done) {
        try {
            manager(c).readRecords(new ReadRecordsRequestUsingIds.Builder<>(ExerciseSessionRecord.class).addClientRecordId(id).build(), c.getMainExecutor(),
                new OutcomeReceiver<ReadRecordsResponse<ExerciseSessionRecord>, HealthConnectException>() {
                    @Override public void onResult(ReadRecordsResponse<ExerciseSessionRecord> r) {
                        JSObject o = new JSObject().put("found", r.getRecords().size());
                        if (!r.getRecords().isEmpty()) {
                            ExerciseSessionRecord x = r.getRecords().get(0);
                            o.put("title", String.valueOf(x.getTitle())).put("type", x.getExerciseType())
                             .put("start", x.getStartTime().toEpochMilli()).put("end", x.getEndTime().toEpochMilli())
                             .put("rev", x.getMetadata().getClientRecordVersion());
                        }
                        done.ok(o);
                    }
                    @Override public void onError(HealthConnectException e) { done.fail(e.getMessage()); }
                });
        } catch (Exception e) { done.fail(e.getMessage()); }
    }
}
