.class public Lbd/aiphone/organizer/AutoRx;
.super Landroid/content/BroadcastReceiver;

.method public constructor <init>()V
    .locals 0
    invoke-direct {p0}, Landroid/content/BroadcastReceiver;-><init>()V
    return-void
.end method

.method static cnt(Ljava/io/File;J)I
    .locals 8
    const/4 v0, 0x0
    :try_s
    invoke-virtual {p0}, Ljava/io/File;->listFiles()[Ljava/io/File;
    move-result-object v1
    if-nez v1, :has
    return v0
    :has
    array-length v2, v1
    const/4 v3, 0x0
    :lp
    if-ge v3, v2, :done
    aget-object v4, v1, v3
    invoke-virtual {v4}, Ljava/io/File;->isFile()Z
    move-result v5
    if-eqz v5, :nx
    invoke-virtual {v4}, Ljava/io/File;->getName()Ljava/lang/String;
    move-result-object v5
    const-string v6, "."
    invoke-virtual {v5, v6}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z
    move-result v5
    if-nez v5, :nx
    invoke-virtual {v4}, Ljava/io/File;->lastModified()J
    move-result-wide v5
    cmp-long v7, v5, p1
    if-ltz v7, :nx
    add-int/lit8 v0, v0, 0x1
    :nx
    add-int/lit8 v3, v3, 0x1
    goto :lp
    :done
    :try_e
    .catch Ljava/lang/Throwable; {:try_s .. :try_e} :catch_0
    :catch_0
    return v0
.end method

.method public onReceive(Landroid/content/Context;Landroid/content/Intent;)V
    .locals 12
    :try_s
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J
    move-result-wide v0
    const-wide/32 v2, 0x240c8400
    sub-long/2addr v0, v2
    invoke-static {}, Landroid/os/Environment;->getExternalStorageDirectory()Ljava/io/File;
    move-result-object v4
    new-instance v5, Ljava/io/File;
    const-string v6, "Download"
    invoke-direct {v5, v4, v6}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V
    invoke-static {v5, v0, v1}, Lbd/aiphone/organizer/AutoRx;->cnt(Ljava/io/File;J)I
    move-result v5
    invoke-static {v4, v0, v1}, Lbd/aiphone/organizer/AutoRx;->cnt(Ljava/io/File;J)I
    move-result v6
    add-int/2addr v5, v6
    if-lez v5, :end
    const-string v6, "notification"
    invoke-virtual {p1, v6}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;
    move-result-object v6
    check-cast v6, Landroid/app/NotificationManager;
    sget v7, Landroid/os/Build$VERSION;->SDK_INT:I
    const/16 v8, 0x1a
    if-lt v7, v8, :old
    new-instance v7, Landroid/app/NotificationChannel;
    const-string v8, "aipo_auto"
    const-string v9, "AI স্বয়ংক্রিয় সাজেশন"
    const/4 v10, 0x3
    invoke-direct {v7, v8, v9, v10}, Landroid/app/NotificationChannel;-><init>(Ljava/lang/String;Ljava/lang/CharSequence;I)V
    invoke-virtual {v6, v7}, Landroid/app/NotificationManager;->createNotificationChannel(Landroid/app/NotificationChannel;)V
    new-instance v7, Landroid/app/Notification$Builder;
    invoke-direct {v7, p1, v8}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;Ljava/lang/String;)V
    goto :bld
    :old
    new-instance v7, Landroid/app/Notification$Builder;
    invoke-direct {v7, p1}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;)V
    :bld
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;
    move-result-object v8
    invoke-virtual {p1}, Landroid/content/Context;->getPackageName()Ljava/lang/String;
    move-result-object v9
    const-string v10, "ic_launcher"
    const-string v11, "drawable"
    invoke-virtual {v8, v10, v11, v9}, Landroid/content/res/Resources;->getIdentifier(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)I
    move-result v8
    invoke-virtual {v7, v8}, Landroid/app/Notification$Builder;->setSmallIcon(I)Landroid/app/Notification$Builder;
    const-string v8, "AI ফোন সংগঠক"
    invoke-virtual {v7, v8}, Landroid/app/Notification$Builder;->setContentTitle(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;
    new-instance v8, Ljava/lang/StringBuilder;
    invoke-direct {v8}, Ljava/lang/StringBuilder;-><init>()V
    invoke-virtual {v8, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;
    const-string v10, " টি নতুন ফাইল সাজানোর অপেক্ষায় — দেখতে চাপুন"
    invoke-virtual {v8, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;
    move-result-object v8
    invoke-virtual {v7, v8}, Landroid/app/Notification$Builder;->setContentText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;
    invoke-virtual {p1}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;
    move-result-object v8
    invoke-virtual {v8, v9}, Landroid/content/pm/PackageManager;->getLaunchIntentForPackage(Ljava/lang/String;)Landroid/content/Intent;
    move-result-object v8
    const/4 v10, 0x0
    const v11, 0xc000000
    invoke-static {p1, v10, v8, v11}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;
    move-result-object v8
    invoke-virtual {v7, v8}, Landroid/app/Notification$Builder;->setContentIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;
    const/4 v8, 0x1
    invoke-virtual {v7, v8}, Landroid/app/Notification$Builder;->setAutoCancel(Z)Landroid/app/Notification$Builder;
    invoke-virtual {v7}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;
    move-result-object v7
    const/16 v8, 0x1b59
    invoke-virtual {v6, v8, v7}, Landroid/app/NotificationManager;->notify(ILandroid/app/Notification;)V
    :end
    :try_e
    .catch Ljava/lang/Throwable; {:try_s .. :try_e} :catch_0
    :catch_0
    return-void
.end method
