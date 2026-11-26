.class public Lbd/aiphone/organizer/Jp;
.super Ljava/lang/Object;
.implements Ljava/lang/Runnable;

.field private a:Landroid/app/Activity;

.field private b:Ljava/lang/String;

.method public constructor <init>(Landroid/app/Activity;Ljava/lang/String;)V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lbd/aiphone/organizer/Jp;->a:Landroid/app/Activity;

    iput-object p2, p0, Lbd/aiphone/organizer/Jp;->b:Ljava/lang/String;

    return-void
.end method

.method public run()V
    .locals 3

    :ts
    iget-object v0, p0, Lbd/aiphone/organizer/Jp;->a:Landroid/app/Activity;

    iget-object v1, p0, Lbd/aiphone/organizer/Jp;->b:Ljava/lang/String;

    const-string v2, ","

    invoke-virtual {v1, v2}, Ljava/lang/String;->split(Ljava/lang/String;)[Ljava/lang/String;

    move-result-object v1

    const/16 v2, 0x4d

    invoke-virtual {v0, v1, v2}, Landroid/app/Activity;->requestPermissions([Ljava/lang/String;I)V

    :te
    .catch Ljava/lang/Throwable; {:ts .. :te} :ca

    :ca
    return-void
.end method
