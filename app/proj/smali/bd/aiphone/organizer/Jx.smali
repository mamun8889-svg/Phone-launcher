.class public Lbd/aiphone/organizer/Jx;
.super Ljava/lang/Object;
.implements Ljava/lang/Runnable;

.field private a:Landroid/app/Activity;

.method public constructor <init>(Landroid/app/Activity;)V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lbd/aiphone/organizer/Jx;->a:Landroid/app/Activity;

    return-void
.end method

.method public run()V
    .locals 8

    :ts
    iget-object v0, p0, Lbd/aiphone/organizer/Jx;->a:Landroid/app/Activity;

    invoke-virtual {v0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    move-result-object v0

    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    move-result-object v0

    invoke-virtual {v0}, Landroid/view/View;->getHeight()I

    move-result v1

    div-int/lit8 v2, v1, 0x2

    add-int/lit16 v3, v2, -0xf0

    add-int/lit16 v4, v2, 0xf0

    new-instance v5, Landroid/graphics/Rect;

    const/4 v6, 0x0

    const/16 v7, 0x78

    invoke-direct {v5, v6, v3, v7, v4}, Landroid/graphics/Rect;-><init>(IIII)V

    new-instance v6, Ljava/util/ArrayList;

    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    invoke-virtual {v6, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    invoke-virtual {v0, v6}, Landroid/view/View;->setSystemGestureExclusionRects(Ljava/util/List;)V

    :te
    .catch Ljava/lang/Throwable; {:ts .. :te} :ca

    :ca
    return-void
.end method
