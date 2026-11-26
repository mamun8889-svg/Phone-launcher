.class public Lbd/aiphone/organizer/Jn;
.super Landroid/service/notification/NotificationListenerService;

.field public static i:Lbd/aiphone/organizer/Jn;

.method public constructor <init>()V
    .locals 0

    invoke-direct {p0}, Landroid/service/notification/NotificationListenerService;-><init>()V

    return-void
.end method

.method public onListenerConnected()V
    .locals 0

    sput-object p0, Lbd/aiphone/organizer/Jn;->i:Lbd/aiphone/organizer/Jn;

    return-void
.end method

.method public onListenerDisconnected()V
    .locals 1

    const/4 v0, 0x0

    sput-object v0, Lbd/aiphone/organizer/Jn;->i:Lbd/aiphone/organizer/Jn;

    return-void
.end method
