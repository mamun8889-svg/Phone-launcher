v0.2 Phase2-4 done: t1 20, t2 30 pass
v0.3 Phase5-7 done: t1 20,t2 30,t3 24
v0.4: icon(user photo), grid presets, profile, AI assistant, shelf, dashboards; t1 20,t2 30,t3 24,t4 38
v0.5 built: native Jb (open/info/usage), quick actions, workspaces, vector icons; t1-5 pass
v0.6 done: back stack, side nav, settings center, quick actions native, wallpaper layer
v0.9.1: in-app option picker (native select popup restores system nav bar)
v1.0: contacts/file search (opt-in), nested settings groups
v1.1: notification badges (NotificationListener Jn)
v1.2: advanced (WRITE_SECURE_SETTINGS), more QA/gestures, font import
v1.3: weather widget, PIN app lock, status rows

## v1.4 (vc19)
- ext12.js: Liquid Physics App Drawer (custom circle physics, spatial-hash collision, rain, bounce, devicemotion tilt gravity + touch fallback, camera inertia, tap-to-launch, idle float, presets, settings cat:liq). Tests t13 (17) pass.
- ext11.js Shizuku Command Centre tested (t14). Regression t1-t12 pass.
- Unverified on-device: tilt sensor feel, fps.

## v1.5 (vc20)
- Fix: liquid world full-height (old #dlist inline display:block overrode hide; now !important + list emptied, solid bg), ResizeObserver/rotation, slower spin (va cap .7, stronger damping). t15 (17) pass.

## v1.6/v1.7 (vc21/22)
- v1.6 ext13.js + Jb.smali packs()/packMap()/packIcon(): icon pack (ADW/Nova/Apex appfilter.xml). Tests t16 (7, mocked native). On-device unverified.
- v1.7 ext14.js: notification-access guide card (official flow), side nav groups+active, grouped bottom action sheet + uninstall confirm, settings-search intents, CSS polish, cinematic rain tweak. t17 (21). Regression t1-t17 pass.
- Not done: home header redesign beyond CSS, Part 12 insets audit on device, animation-system unification.

## v1.8 (vc23)
- ext15.js + Jb.bio() + MainActivity.onActivityResult(0x1b5a): device-credential unlock (createConfirmDeviceCredentialIntent) as alt to launcher PIN; folder badge sums; micro-feedback CSS. t18 (6). Regression t1-t18 pass. Unverified on device.
- Remaining: Shizuku direct exec (binder), icon-pack on real packs, doc/SMS search, offline AI model import, inset audit on device.

## v1.9 (vc24)
- ext16.js + Jb.sms() + READ_SMS: opt-in SMS inbox search in drawer. t19 (3). Regression pass. (Jb.smali was restored from v1.8 decompile after a bad patch; verified 40 methods.)
- Not feasible/remaining: Shizuku binder exec, PDF/Word doc search (needs all-files/SAF), offline AI model import.
