.class public Lbd/aiphone/organizer/Jacc;
.super Landroid/accessibilityservice/AccessibilityService;

.field public static i:Lbd/aiphone/organizer/Jacc;

.method public constructor <init>()V
    .locals 0

    invoke-direct {p0}, Landroid/accessibilityservice/AccessibilityService;-><init>()V

    return-void
.end method

.method protected onServiceConnected()V
    .locals 0

    sput-object p0, Lbd/aiphone/organizer/Jacc;->i:Lbd/aiphone/organizer/Jacc;

    return-void
.end method

.method public onAccessibilityEvent(Landroid/view/accessibility/AccessibilityEvent;)V
    .locals 0

    return-void
.end method

.method public onInterrupt()V
    .locals 0

    return-void
.end method

.method public onUnbind(Landroid/content/Intent;)Z
    .locals 1

    const/4 v0, 0x0

    sput-object v0, Lbd/aiphone/organizer/Jacc;->i:Lbd/aiphone/organizer/Jacc;

    invoke-super {p0, p1}, Landroid/app/Service;->onUnbind(Landroid/content/Intent;)Z

    move-result v0

    return v0
.end method
