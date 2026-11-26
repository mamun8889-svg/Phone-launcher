.class public Lbd/aiphone/organizer/Sch;
.super Ljava/lang/Object;

.method public static schedule(Landroid/content/Context;)V
    .locals 12
    :try_s
    const-string v0, "aipo"
    const/4 v1, 0x0
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;
    move-result-object v0
    const-string v1, "son"
    const/4 v2, 0x0
    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z
    move-result v5
    const-string v1, "sh"
    const/16 v2, 0x14
    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I
    move-result v6
    const-string v1, "sm"
    const/4 v2, 0x0
    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I
    move-result v7
    const-string v1, "alarm"
    invoke-virtual {p0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;
    move-result-object v1
    check-cast v1, Landroid/app/AlarmManager;
    new-instance v2, Landroid/content/Intent;
    const-class v3, Lbd/aiphone/organizer/AutoRx;
    invoke-direct {v2, p0, v3}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V
    const/16 v3, 0x1b5a
    const v4, 0xc000000
    invoke-static {p0, v3, v2, v4}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;
    move-result-object v2
    if-nez v5, :on
    invoke-virtual {v1, v2}, Landroid/app/AlarmManager;->cancel(Landroid/app/PendingIntent;)V
    return-void
    :on
    invoke-static {}, Ljava/util/Calendar;->getInstance()Ljava/util/Calendar;
    move-result-object v3
    const/16 v4, 0xb
    invoke-virtual {v3, v4, v6}, Ljava/util/Calendar;->set(II)V
    const/16 v4, 0xc
    invoke-virtual {v3, v4, v7}, Ljava/util/Calendar;->set(II)V
    const/16 v4, 0xd
    const/4 v5, 0x0
    invoke-virtual {v3, v4, v5}, Ljava/util/Calendar;->set(II)V
    const/16 v4, 0xe
    invoke-virtual {v3, v4, v5}, Ljava/util/Calendar;->set(II)V
    invoke-virtual {v3}, Ljava/util/Calendar;->getTimeInMillis()J
    move-result-wide v8
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J
    move-result-wide v10
    cmp-long v4, v8, v10
    if-gtz v4, :fut
    const-wide/32 v10, 0x5265c00
    add-long/2addr v8, v10
    :fut
    move-object v5, v1
    const/4 v6, 0x1
    move-wide v7, v8
    const-wide/32 v9, 0x5265c00
    move-object v11, v2
    invoke-virtual/range {v5 .. v11}, Landroid/app/AlarmManager;->setInexactRepeating(IJJLandroid/app/PendingIntent;)V
    :try_e
    .catch Ljava/lang/Throwable; {:try_s .. :try_e} :catch_0
    :catch_0
    return-void
.end method
