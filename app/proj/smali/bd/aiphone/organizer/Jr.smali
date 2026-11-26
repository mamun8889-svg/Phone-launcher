.class public Lbd/aiphone/organizer/Jr;
.super Ljava/lang/Object;
.implements Ljava/lang/Runnable;

.field private a:Landroid/app/Activity;

.field private b:Z

.method public constructor <init>(Landroid/app/Activity;Z)V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lbd/aiphone/organizer/Jr;->a:Landroid/app/Activity;

    iput-boolean p2, p0, Lbd/aiphone/organizer/Jr;->b:Z

    return-void
.end method

.method public run()V
    .locals 3

    :ts
    iget-object v0, p0, Lbd/aiphone/organizer/Jr;->a:Landroid/app/Activity;

    invoke-virtual {v0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    move-result-object v0

    iget-boolean v1, p0, Lbd/aiphone/organizer/Jr;->b:Z

    if-nez v1, :hide

    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    move-result-object v1

    const/16 v2, 0x100

    invoke-virtual {v1, v2}, Landroid/view/View;->setSystemUiVisibility(I)V

    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x1e

    if-lt v1, v2, :end

    invoke-virtual {v0}, Landroid/view/Window;->getInsetsController()Landroid/view/WindowInsetsController;

    move-result-object v1

    invoke-static {}, Landroid/view/WindowInsets$Type;->navigationBars()I

    move-result v2

    invoke-interface {v1, v2}, Landroid/view/WindowInsetsController;->show(I)V

    :end
    return-void

    :hide
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x1e

    if-lt v1, v2, :old

    invoke-virtual {v0}, Landroid/view/Window;->getInsetsController()Landroid/view/WindowInsetsController;

    move-result-object v1

    invoke-static {}, Landroid/view/WindowInsets$Type;->navigationBars()I

    move-result v2

    invoke-interface {v1, v2}, Landroid/view/WindowInsetsController;->hide(I)V

    const/4 v2, 0x2

    invoke-interface {v1, v2}, Landroid/view/WindowInsetsController;->setSystemBarsBehavior(I)V

    :old

    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    move-result-object v0

    const/16 v1, 0x1302

    invoke-virtual {v0, v1}, Landroid/view/View;->setSystemUiVisibility(I)V

    :te
    .catch Ljava/lang/Throwable; {:ts .. :te} :ca

    :ca
    return-void
.end method
