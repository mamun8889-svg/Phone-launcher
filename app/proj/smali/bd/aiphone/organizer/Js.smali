.class public Lbd/aiphone/organizer/Js;
.super Ljava/lang/Object;
.implements Ljava/lang/Runnable;

.field private a:Lbd/aiphone/organizer/MainActivity;
.field private s:Ljava/lang/String;

.method public constructor <init>(Lbd/aiphone/organizer/MainActivity;Ljava/lang/String;)V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lbd/aiphone/organizer/Js;->a:Lbd/aiphone/organizer/MainActivity;

    iput-object p2, p0, Lbd/aiphone/organizer/Js;->s:Ljava/lang/String;

    return-void
.end method

.method public run()V
    .locals 2

    iget-object v0, p0, Lbd/aiphone/organizer/Js;->a:Lbd/aiphone/organizer/MainActivity;

    iget-object v1, p0, Lbd/aiphone/organizer/Js;->s:Ljava/lang/String;

    invoke-virtual {v0, v1}, Lbd/aiphone/organizer/MainActivity;->cb(Ljava/lang/String;)V

    return-void
.end method
