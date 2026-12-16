import { AllowedAppId, Language, LockedAppId, RingtoneId } from '../types';

export interface TranslationSchema {
  dir: 'rtl' | 'ltr';
  langName: string;
  appName: string;
  header: {
    settingsAria: string;
    soundAria: string;
    backAria: string;
    simulatorToggleFull: string;
    simulatorToggleShort: string;
  };
  welcome: {
    headline: string;
    subheadline: string;
    startStudying: string;
    howItWorksTitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    alwaysOpenTitle: string;
    alwaysOpenDesc: string;
    alarmPreviewLabel: string;
  };
  setup: {
    title: string;
    subtitle: string;
    step1Label: string;
    step1Title: string;
    hours: string;
    minutes: string;
    seconds: string;
    quickPresets: string;
    presetDemo: string;
    presetShort: string;
    presetPomodoro: string;
    presetExam: string;
    alarmToneLabel: string;
    changeTone: string;
    step2Label: string;
    step2Title: string;
    exercisePlaceholder: string;
    exerciseUnit: string;
    earlyUnlockHelper: (required: number, total: number) => string;
    enterPositiveGoal: string;
    step3Label: string;
    lockAppsCta: string;
    validationDuration: string;
    validationGoal: string;
    backToWelcome: string;
  };
  focus: {
    activeTitle: string;
    remainingLabel: string;
    elapsedLabel: string;
    alarmSetTo: string;
    progressTitle: string;
    requiredMilestone: (required: number, total: number) => string;
    completedSoFar: (done: number, total: number) => string;
    remainingToMilestone: (left: number) => string;
    milestoneReadyToVerify: string;
    photoUnlockCta: string;
    photoUnlockSub: (required: number) => string;
    lockedAppsTitle: string;
    lockedAppsSubtitle: string;
    allowedAppsTitle: string;
    allowedAppsSubtitle: string;
    lockedBadge: string;
    allowedBadge: string;
    lockedOverlayTitle: (appName: string) => string;
    lockedOverlayBody: (timeLeft: string, required: number) => string;
    lockedOverlayPhotoBtn: string;
    lockedOverlayBackBtn: string;
  };
  verify: {
    modalTitle: string;
    modalSubtitle: (required: number, total: number) => string;
    addFromGallery: string;
    takePhoto: string;
    pageLabel: (index: number) => string;
    removePageAria: string;
    addAnotherPage: string;
    emptyDropTitle: string;
    emptyDropSubtitle: string;
    verifyCta: string;
    verifyingCta: string;
    verifiedBadge: string;
    verifiedTitle: string;
    verifiedDesc: (detected: number, required: number) => string;
    unlockNowBtn: string;
    insufficientTitle: string;
    insufficientDesc: (detected: number, required: number, moreNeeded: number) => string;
    notStudyWorkTitle: string;
    returnToTimerBtn: string;
    demoToggleLabel: string;
    demoModeReal: string;
    demoModeApprove: string;
    demoModeReject: string;
    demoSampleHint: string;
    errorPrefix: string;
  };
  completion: {
    alarmTitle: string;
    alarmSubtitle: string;
    stopRingtoneCta: string;
    ringtoneLabel: string;
    unlockedTitle: string;
    unlockedByTimer: string;
    unlockedByPhoto: string;
    statStudyTime: string;
    statExercises: string;
    statUnlockMethod: string;
    methodTimer: string;
    methodPhoto: string;
    allAppsOpenTitle: string;
    allAppsOpenDesc: string;
    startNewSessionCta: string;
  };
  settings: {
    title: string;
    languageSection: string;
    themeSection: string;
    themeSystem: string;
    themeLight: string;
    themeDark: string;
    strictModeSection: string;
    strictModeTitle: string;
    strictModeDesc: string;
    ringtoneSection: string;
    ringtoneHint: string;
    playingLabel: string;
    stopPreview: string;
    closeBtn: string;
    endActiveSession: string;
    endActiveConfirm: string;
  };
  strictLock: {
    warningTitle: string;
    warningBody: string;
    penaltyApplied: string;
    resumeFocusBtn: string;
    distractionCounterLabel: string;
    penaltyTotalLabel: (mins: number) => string;
    fullscreenActive: string;
    enterFullscreenBtn: string;
    strictPenaltyEnabled: string;
    testLeaveBtn: string;
    modalTitle: string;
    modalBody: string;
    modalBackBtn: string;
    modalGiveUpBtn: string;
    modalHoldHint: string;
    modalHoldingProgress: (secondsLeft: string) => string;
    modalTimeRemainingLabel: string;
  };
  simulator: {
    panelTitle: string;
    panelSubtitle: string;
    closeSimulator: string;
    statusLocked: string;
    statusUnlocked: string;
    previewLockOn: string;
    previewLockOff: string;
    widgetTimerLabel: string;
    widgetReadyLabel: string;
    blockedSectionLabel: string;
    allowedSectionLabel: string;
    blockedPopupTitle: (appName: string) => string;
    blockedPopupBody: string;
    blockedPopupVerifyBtn: string;
    blockedPopupDismissBtn: string;
    unlockedToast: (appName: string) => string;
    backHomeBtn: string;
    blockedApps: {
      tiktok: string;
      instagram: string;
      whatsapp: string;
      roblox: string;
      youtube: string;
      brawlstars: string;
    };
    allowedApps: {
      emergency: string;
      calculator: string;
      camera: string;
      dictionary: string;
    };
    emergencyApp: {
      title: string;
      subtitle: string;
      mom: string;
      dad: string;
      mda: string;
      calling: (name: string) => string;
      endCall: string;
    };
    cameraApp: {
      title: string;
      activeHint: string;
      idleHint: string;
      openVerifyBtn: string;
      startStudyHint: string;
    };
    dictionaryApp: {
      title: string;
      searchPlaceholder: string;
      noResults: string;
    };
  };
  ringtones: Record<RingtoneId, { name: string; desc: string }>;
  lockedApps: Record<LockedAppId, string>;
  allowedApps: Record<AllowedAppId, { name: string; shortDesc: string }>;
  allowedModals: {
    permittedBanner: string;
    close: string;
    phone: {
      title: string;
      parentsSection: string;
      emergencySection: string;
      mom: string;
      dad: string;
      police: string;
      ambulance: string;
      fire: string;
      calling: (name: string) => string;
      endCall: string;
    };
    whatsapp: {
      title: string;
      modeNotice: string;
      momChat: string;
      momMsg: string;
      studyGroup: string;
      studyGroupMsg: string;
      inputPlaceholder: string;
      send: string;
    };
    calculator: {
      title: string;
      clear: string;
      error: string;
    };
    clock: {
      title: string;
      localTime: string;
      focusRemaining: string;
      selectedAlarm: string;
    };
    aiTools: {
      title: string;
      subtitle: string;
      geminiDesc: string;
      chatgptDesc: string;
      formulasTitle: string;
      quadraticLabel: string;
      pythagorasLabel: string;
      slopeLabel: string;
      activeBadge: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  he: {
    dir: 'rtl',
    langName: 'עברית',
    appName: 'LockStudin',
    header: {
      settingsAria: 'הגדרות',
      soundAria: 'בחירת צלצול שעון מעורר',
      backAria: 'חזרה',
      simulatorToggleFull: 'מצב סימולטור (בדיקת נעילת OS)',
      simulatorToggleShort: 'סימולטור OS',
    },
    welcome: {
      headline: 'לומדים בריכוז מלא, בלי הסחות דעת מהטלפון',
      subheadline:
        'נועלים רשתות חברתיות ומשחקים לזמן שבחרתם — ומשחררים כשהטיימר מצלצל או כשמצלמים לפחות 50% מהתרגילים שפתרתם.',
      startStudying: 'תחילת למידה',
      howItWorksTitle: 'איך זה עובד',
      step1Title: 'מגדירים זמן ויעד תרגילים',
      step1Desc: 'בוחרים שעות, דקות ושניות ומזינים כמה תרגילים מתוכננים למפגש.',
      step2Title: 'נועלים אפליקציות מסיחות',
      step2Desc: 'טיקטוק, אינסטגרם ומשחקים ננעלים, בזמן שכלי למידה וחירום נשארים פתוחים.',
      step3Title: 'משחררים בזמן או ב־50% תרגילים',
      step3Desc: 'מחכים לצלצול הסיום או מעלים צילום מחברת לאימות מוקדם של חצי מהתרגילים.',
      alwaysOpenTitle: 'פתוח תמיד בזמן למידה',
      alwaysOpenDesc: 'טלפון וחירום, וואטסאפ, מחשבון, שעון ו־Gemini / ChatGPT.',
      alarmPreviewLabel: 'צלצול סיום נבחר',
    },
    setup: {
      title: 'הגדרת מפגש למידה',
      subtitle: 'בחרו משך זמן ויעד תרגילים כדי להתחיל להתרכז.',
      step1Label: 'שלב 1',
      step1Title: 'כמה זמן לומדים?',
      hours: 'שעות',
      minutes: 'דקות',
      seconds: 'שניות',
      quickPresets: 'קיצורי זמן',
      presetDemo: '15 שנ׳ (בדיקה)',
      presetShort: '10 דק׳',
      presetPomodoro: '25 דק׳',
      presetExam: '45 דק׳',
      alarmToneLabel: 'צלצול סיום טיימר',
      changeTone: 'שינוי צלצול',
      step2Label: 'שלב 2',
      step2Title: 'כמה תרגילים מתוכננים?',
      exercisePlaceholder: 'לדוגמה: 10',
      exerciseUnit: 'תרגילים',
      earlyUnlockHelper: (required, total) =>
        `פתרו לפחות ${required} מתוך ${total} תרגילים (50%) לשחרור מוקדם`,
      enterPositiveGoal: 'הזינו מספר תרגילים (1 ומעלה) לחישוב יעד 50%.',
      step3Label: 'שלב 3',
      lockAppsCta: 'נעילת אפליקציות',
      validationDuration: 'בחרו זמן למידה גדול מ־0 שניות',
      validationGoal: 'הזינו לפחות תרגיל אחד',
      backToWelcome: 'חזרה למסך הפתיחה',
    },
    focus: {
      activeTitle: 'מצב למידה פעיל',
      remainingLabel: 'זמן נותר לשחרור אוטומטי',
      elapsedLabel: 'זמן שעבר',
      alarmSetTo: 'צלצול סיום',
      progressTitle: 'התקדמות תרגילים',
      requiredMilestone: (required, total) =>
        `נדרשים ${required} מתוך ${total} תרגילים לשחרור מוקדם`,
      completedSoFar: (done, total) => `סומנו ${done} מתוך ${total}`,
      remainingToMilestone: (left) => `עוד ${left} תרגילים עד ליעד ה־50%`,
      milestoneReadyToVerify: 'הגעתם ל־50%! אפשר לצלם את המחברת לשחרור מוקדם.',
      photoUnlockCta: 'צילום תרגילים לשחרור מוקדם (50%)',
      photoUnlockSub: (required) => `נדרש אימות של ${required} תרגילים פתורים לפחות`,
      lockedAppsTitle: 'אפליקציות נעולות בזמן מסך',
      lockedAppsSubtitle: 'נפתחות בצלצול הטיימר או באימות 50%',
      allowedAppsTitle: 'פתוח תמיד ללמידה ולחירום',
      allowedAppsSubtitle: 'גישה מלאה גם בזמן נעילה',
      lockedBadge: 'נעול',
      allowedBadge: 'פתוח',
      lockedOverlayTitle: (appName) => `${appName} נעולה כרגע`,
      lockedOverlayBody: (timeLeft, required) =>
        `אפליקציות הסחת הדעת נעולות כדי לעזור לך להתרכז. הן ייפתחו בעוד ${timeLeft}, או מוקדם יותר לאחר צילום ואימות של ${required} תרגילים לפחות.`,
      lockedOverlayPhotoBtn: 'צילום תרגילים לשחרור',
      lockedOverlayBackBtn: 'חזרה ללמידה',
    },
    verify: {
      modalTitle: 'צילום מחברת לשחרור מוקדם',
      modalSubtitle: (required, total) =>
        `העלו עמוד אחד או יותר עם לפחות ${required} תרגילים פתורים (50% מתוך ${total}).`,
      addFromGallery: 'העלאת תמונות',
      takePhoto: 'צילום במצלמה',
      pageLabel: (i) => `עמוד ${i}`,
      removePageAria: 'הסרת עמוד',
      addAnotherPage: 'הוספת עמוד נוסף',
      emptyDropTitle: 'הוסיפו צילומי מחברת או דף עבודה',
      emptyDropSubtitle: 'ניתן לצלם מספר עמודים באותה בדיקה אם התרגילים פרוסים על יותר מדף אחד.',
      verifyCta: 'בדיקה ואימות באמצעות AI',
      verifyingCta: 'בודק את התרגילים בעמודים...',
      verifiedBadge: 'אושר — 50% ומעלה',
      verifiedTitle: 'אומתו לפחות 50% מהתרגילים!',
      verifiedDesc: (detected, required) =>
        `זוהו ${detected} תרגילים פתורים (היעד לשחרור מוקדם: ${required}). כל האפליקציות משוחררות עכשיו.`,
      unlockNowBtn: 'שחרור אפליקציות וסיכום',
      insufficientTitle: 'עדיין לא הגעתם ל־50% מהתרגילים',
      insufficientDesc: (detected, required, more) =>
        `זוהו כ־${detected} תרגילים פתורים מתוך ${required} הנדרשים. חסרים עוד ${more} תרגילים — אפשר לצלם עמוד נוסף או לחזור לטיימר.`,
      notStudyWorkTitle: 'לא זוהו תרגילים פתורים בתמונה',
      returnToTimerBtn: 'חזרה לטיימר',
      demoToggleLabel: 'מצב בדיקה (Demo Quick-Verify)',
      demoModeReal: 'בדיקת AI אמיתית',
      demoModeApprove: 'סימולציית אישור (50%+)',
      demoModeReject: 'סימולציית דחייה (<50%)',
      demoSampleHint: 'במצב סימולציה ניתן ללחוץ על בדיקה גם בלי להעלות קובץ.',
      errorPrefix: 'שגיאה באימות התמונות:',
    },
    completion: {
      alarmTitle: 'זמן הלמידה הסתיים!',
      alarmSubtitle: 'הטיימר הגיע ל־00:00:00 — כל הכבוד על ההתמדה.',
      stopRingtoneCta: 'עצירת צלצול ושחרור אפליקציות',
      ringtoneLabel: 'צלצול פעיל',
      unlockedTitle: 'כל האפליקציות שוחררו!',
      unlockedByTimer: 'סיימתם את זמן הלמידה במלואו.',
      unlockedByPhoto: 'אומתו לפחות 50% מהתרגילים באמצעות צילום המחברת.',
      statStudyTime: 'זמן למידה',
      statExercises: 'תרגילים שהושלמו',
      statUnlockMethod: 'אופן השחרור',
      methodTimer: 'סיום טיימר',
      methodPhoto: 'אימות 50% בצילום',
      allAppsOpenTitle: 'אפליקציות זמינות כעת',
      allAppsOpenDesc: 'נעילת זמן המסך הוסרה בהצלחה.',
      startNewSessionCta: 'התחלת מפגש למידה חדש',
    },
    settings: {
      title: 'הגדרות',
      languageSection: 'שפה וכיוון תצוגה',
      themeSection: 'מצב תצוגה (בהיר / כהה)',
      themeSystem: 'ברירת מחדל',
      themeLight: 'בהיר',
      themeDark: 'כהה',
      strictModeSection: 'אכיפת ריכוז קפדנית',
      strictModeTitle: 'מצב קפדני (עונש: +5 דקות ביציאה מהאפליקציה)',
      strictModeDesc: 'מוסיף אוטומטית 5 דקות לטיימר בכל פעם שמחליפים לשונית או עוזבים את המסך בזמן נעילה.',
      ringtoneSection: 'צלצול סיום טיימר',
      ringtoneHint: 'הקישו על צלצול כדי לשמוע דוגמה ולבחור אותו',
      playingLabel: 'מתנגן',
      stopPreview: 'עצירה',
      closeBtn: 'סיום',
      endActiveSession: 'ביטול מפגש הדגמה נוכחי',
      endActiveConfirm: 'המפגש הפעיל ייעצר ותחזרו להגדרת מפגש חדש.',
    },
    strictLock: {
      warningTitle: 'הריכוז הופר! חזרו ל־LockStudin כדי להשלים את המפגש',
      warningBody: 'זוהתה יציאה מהלשונית או מהמסך המלא בזמן נעילת למידה פעילה.',
      penaltyApplied: 'עונש מצב קפדני: נוספו +5 דקות לטיימר!',
      resumeFocusBtn: 'חזרתי — המשך למידה',
      distractionCounterLabel: 'ניסיונות הסחה',
      penaltyTotalLabel: (mins) => `+${mins} דק׳ עונש`,
      fullscreenActive: 'מסך מלא פעיל',
      enterFullscreenBtn: 'חזרה למסך מלא',
      strictPenaltyEnabled: 'מצב קפדני פעיל (+5 דק׳ ביציאה)',
      testLeaveBtn: 'בדיקת התרעת יציאה',
      modalTitle: 'הלו! לאן את הולכת? 😅',
      modalBody: 'את באמצע זמן למידה נעול. בטוחה שאת רוצה לוותר ולצאת?',
      modalBackBtn: 'חזרה ללמידה (המשך טיימר)',
      modalGiveUpBtn: 'כן, אני מוותרת (ביטול נעילה)',
      modalHoldHint: 'לביטול הנעילה יש ללחוץ ולהחזיק במשך 3 שניות רצופות',
      modalHoldingProgress: (sec) => `המשיכי ללחוץ עוד ${sec} שנ׳...`,
      modalTimeRemainingLabel: 'זמן שנותר למפגש',
    },
    simulator: {
      panelTitle: 'סימולטור מסך הבית (OS App Lock)',
      panelSubtitle: 'בדקו כיצד LockStudin חוסם אפליקציות מסיחות ברמת המכשיר',
      closeSimulator: 'סגירת סימולטור',
      statusLocked: 'נעילת OS פעילה',
      statusUnlocked: 'אפליקציות פתוחות',
      previewLockOn: 'נעילת הדגמה פעילה',
      previewLockOff: 'הפעלת נעילת הדגמה',
      widgetTimerLabel: 'נעילה פעילה · נותר',
      widgetReadyLabel: 'הפעל מפגש או נעילת הדגמה לבדיקת החסימה',
      blockedSectionLabel: 'אפליקציות חסומות',
      allowedSectionLabel: 'חירום וכלי למידה פתוחים',
      blockedPopupTitle: (appName) => `${appName} חסומה`,
      blockedPopupBody: 'חסום ע״י LockStudin עד לאימות 50% מהתרגילים או סיום הטיימר',
      blockedPopupVerifyBtn: 'צילום 50% תרגילים',
      blockedPopupDismissBtn: 'הבנתי',
      unlockedToast: (appName) => `${appName} פתוחה כרגע — התחילו למידה או הפעילו נעילת הדגמה כדי לבדוק חסימה.`,
      backHomeBtn: 'מסך הבית',
      blockedApps: {
        tiktok: 'TikTok',
        instagram: 'Instagram',
        whatsapp: 'WhatsApp',
        roblox: 'Roblox',
        youtube: 'YouTube',
        brawlstars: 'Brawl Stars',
      },
      allowedApps: {
        emergency: 'חיוג חירום',
        calculator: 'מחשבון',
        camera: 'מצלמה',
        dictionary: 'מילון',
      },
      emergencyApp: {
        title: 'חיוג חירום והורים',
        subtitle: 'זמין תמיד גם בזמן נעילה מלאה',
        mom: 'אמא',
        dad: 'אבא',
        mda: 'מד״א 101',
        calling: (name) => `מתקשר אל ${name}...`,
        endCall: 'ניתוק',
      },
      cameraApp: {
        title: 'מצלמת אימות תרגילים',
        activeHint: 'המצלמה פתוחה לצילום דפי מחברת לשחרור מוקדם (50%).',
        idleHint: 'בזמן מפגש פעיל, מצלמת אימות התרגילים נשארת זמינה תמיד.',
        openVerifyBtn: 'פתיחת אימות תרגילים',
        startStudyHint: 'התחילו מפגש למידה כדי לצלם ולאמת תרגילים.',
      },
      dictionaryApp: {
        title: 'מילון לימודים',
        searchPlaceholder: 'חיפוש מושג בעברית או באנגלית...',
        noResults: 'לא נמצאו מושגים תואמים.',
      },
    },
    ringtones: {
      radar: { name: 'רדאר (Radar)', desc: 'צלצול קלאסי ברור ומדויק' },
      reflection: { name: 'השתקפות (Reflection)', desc: 'מרימבה מודרנית נעימה' },
      chimes: { name: 'פעמונים (Chimes)', desc: 'צליל פעמונים רגוע וצלול' },
      beacon: { name: 'משואה (Beacon)', desc: 'פולס קצבי וממוקד' },
      apex: { name: 'שיא (Apex)', desc: 'תווים קצרים ואנרגטיים' },
      silk: { name: 'משי (Silk)', desc: 'אקורדים רכים לסיום נינוח' },
    },
    lockedApps: {
      tiktok: 'TikTok',
      instagram: 'Instagram',
      youtube: 'YouTube',
      brawlstars: 'Brawl Stars',
      roblox: 'Roblox',
      snapchat: 'Snapchat',
      discord: 'Discord',
      x: 'X',
    },
    allowedApps: {
      phone: { name: 'טלפון וחירום', shortDesc: 'הורים ומוקדי חירום' },
      whatsapp: { name: 'וואטסאפ', shortDesc: 'הודעות הורים ולימודים' },
      calculator: { name: 'מחשבון', shortDesc: 'חישובים ונוסחאות' },
      clock: { name: 'שעון', shortDesc: 'שעה נוכחית וצלצול' },
      ai_tools: { name: 'Gemini ו־ChatGPT', shortDesc: 'עזרה בשאלות לימודים' },
    },
    allowedModals: {
      permittedBanner: 'אפליקציה זו מאושרת ופתוחה לשימוש בזמן מצב למידה',
      close: 'סגירה',
      phone: {
        title: 'טלפון וחירום',
        parentsSection: 'חיוג מהיר להורים',
        emergencySection: 'מוקדי חירום בישראל',
        mom: 'אמא',
        dad: 'אבא',
        police: 'משטרה (100)',
        ambulance: 'מד״א (101)',
        fire: 'כיבוי אש (102)',
        calling: (name) => `מתקשר אל ${name}...`,
        endCall: 'ניתוק שיחה',
      },
      whatsapp: {
        title: 'וואטסאפ — גישת למידה ומשפחה',
        modeNotice: 'קבוצות משפחה ולימודים נשארות זמינות לעדכונים ועזרה בשיעורי בית.',
        momChat: 'אמא',
        momMsg: 'בהצלחה במתמטיקה! תעדכן כשתסיים את התרגילים',
        studyGroup: 'קבוצת מתמטיקה 5 יח״ל',
        studyGroupMsg: 'מישהו פתר כבר את שאלה 4 בעמוד 112?',
        inputPlaceholder: 'כתבו הודעה קצרה...',
        send: 'שליחה',
      },
      calculator: {
        title: 'מחשבון לימודים',
        clear: 'נקה',
        error: 'שגיאה',
      },
      clock: {
        title: 'שעון',
        localTime: 'שעה מקומית',
        focusRemaining: 'נותר במפגש הלמידה',
        selectedAlarm: 'צלצול סיום פעיל',
      },
      aiTools: {
        title: 'עזרי למידה — Gemini ו־ChatGPT',
        subtitle: 'כלי הבינה המלאכותית פתוחים בזמן למידה לצורך הסברים, רמזים ובדיקת דרך פתרון.',
        geminiDesc: 'זמין לשאלות הסבר, סיכומים ועזרה בתרגילים.',
        chatgptDesc: 'זמין לבדיקת שלבי פתרון ותרגול למבחן.',
        formulasTitle: 'נוסחאון מהיר (מתמטיקה)',
        quadraticLabel: 'נוסחת השורשים',
        pythagorasLabel: 'משפט פיתגורס',
        slopeLabel: 'שיפוע ישר',
        activeBadge: 'מאושר בלמידה',
      },
    },
  },

  ar: {
    dir: 'rtl',
    langName: 'العربية',
    appName: 'LockStudin',
    header: {
      settingsAria: 'الإعدادات',
      soundAria: 'اختيار نغمة المنبه',
      backAria: 'رجوع',
      simulatorToggleFull: 'وضع المحاكي (اختبار قفل النظام)',
      simulatorToggleShort: 'محاكي النظام',
    },
    welcome: {
      headline: 'ادرس بتركيز كامل، بدون مشتتات الهاتف',
      subheadline:
        'اقفل تطبيقات التواصل والألعاب طوال وقت الدراسة — وافتحها عند رنين المؤقت أو بعد تصوير 50% على الأقل من تمارينك المحلولة.',
      startStudying: 'بدء الدراسة',
      howItWorksTitle: 'كيف يعمل التطبيق',
      step1Title: 'حدد المدة وعدد التمارين',
      step1Desc: 'اختر الساعات والدقائق والثواني وأدخل عدد التمارين المخططة للجلسة.',
      step2Title: 'اقفل التطبيقات المشتتة',
      step2Desc: 'تُقفل تطبيقات الترفيه والألعاب بينما تبقى أدوات الدراسة والطوارئ مفتوحة.',
      step3Title: 'افتح بالوقت أو بصورة 50% من الحل',
      step3Desc: 'انتظر نغمة انتهاء الوقت أو ارفع صور الدفتر للتحقق المبكر من نصف التمارين.',
      alwaysOpenTitle: 'مفتوح دائمًا أثناء الدراسة',
      alwaysOpenDesc: 'الهاتف والطوارئ، واتساب، الآلة الحاسبة، الساعة، وGemini / ChatGPT.',
      alarmPreviewLabel: 'نغمة المنبه المختارة',
    },
    setup: {
      title: 'إعداد جلسة الدراسة',
      subtitle: 'اختر مدة التركيز وهدف التمارين للبدء فورًا.',
      step1Label: 'الخطوة 1',
      step1Title: 'كم مدة الدراسة؟',
      hours: 'ساعات',
      minutes: 'دقائق',
      seconds: 'ثوانٍ',
      quickPresets: 'أوقات سريعة',
      presetDemo: '15 ث (تجربة)',
      presetShort: '10 د',
      presetPomodoro: '25 د',
      presetExam: '45 د',
      alarmToneLabel: 'نغمة انتهاء المؤقت',
      changeTone: 'تغيير النغمة',
      step2Label: 'الخطوة 2',
      step2Title: 'كم تمرينًا تخطط لحله؟',
      exercisePlaceholder: 'مثال: 10',
      exerciseUnit: 'تمارين',
      earlyUnlockHelper: (required, total) =>
        `حلّ ${required} على الأقل من أصل ${total} تمارين (50%) للفتح المبكر`,
      enterPositiveGoal: 'أدخل عدد التمارين (1 فأكثر) لحساب هدف 50%.',
      step3Label: 'الخطوة 3',
      lockAppsCta: 'قفل التطبيقات',
      validationDuration: 'اختر مدة دراسة أكبر من 0 ثانية',
      validationGoal: 'أدخل تمرينًا واحدًا على الأقل',
      backToWelcome: 'العودة إلى البداية',
    },
    focus: {
      activeTitle: 'وضع التركيز نشط',
      remainingLabel: 'الوقت المتبقي للفتح التلقائي',
      elapsedLabel: 'الوقت المنقضي',
      alarmSetTo: 'نغمة الانتهاء',
      progressTitle: 'تقدم التمارين',
      requiredMilestone: (required, total) =>
        `يلزم حل ${required} من ${total} تمارين للفتح المبكر`,
      completedSoFar: (done, total) => `أنجزت ${done} من ${total}`,
      remainingToMilestone: (left) => `تبقّى ${left} تمارين للوصول إلى هدف 50%`,
      milestoneReadyToVerify: 'وصلت إلى 50%! يمكنك تصوير الدفتر للفتح المبكر الآن.',
      photoUnlockCta: 'تصوير التمارين للفتح المبكر (50%)',
      photoUnlockSub: (required) => `يلزم التحقق من حل ${required} تمارين على الأقل`,
      lockedAppsTitle: 'التطبيقات المقفلة مؤقتًا',
      lockedAppsSubtitle: 'تُفتح عند انتهاء المؤقت أو إثبات 50%',
      allowedAppsTitle: 'مفتوح دائمًا للدراسة والطوارئ',
      allowedAppsSubtitle: 'وصول كامل أثناء القفل',
      lockedBadge: 'مقفل',
      allowedBadge: 'مفتوح',
      lockedOverlayTitle: (appName) => `تطبيق ${appName} مقفل حاليًا`,
      lockedOverlayBody: (timeLeft, required) =>
        `تطبيقات الترفيه مقفلة لمساعدتك على التركيز. ستُفتح بعد ${timeLeft}، أو مبكرًا عند تصوير والتحقق من حل ${required} تمارين على الأقل.`,
      lockedOverlayPhotoBtn: 'تصوير التمارين للفتح',
      lockedOverlayBackBtn: 'العودة للدراسة',
    },
    verify: {
      modalTitle: 'تصوير الدفتر للفتح المبكر',
      modalSubtitle: (required, total) =>
        `ارفع صفحة أو أكثر تُظهر حل ${required} تمارين على الأقل (50% من ${total}).`,
      addFromGallery: 'رفع صور',
      takePhoto: 'التقاط بالكاميرا',
      pageLabel: (i) => `صفحة ${i}`,
      removePageAria: 'حذف الصفحة',
      addAnotherPage: 'إضافة صفحة أخرى',
      emptyDropTitle: 'أضف صور صفحات الدفتر أو أوراق العمل',
      emptyDropSubtitle: 'يمكنك رفع عدة صفحات في نفس التحقق إذا امتدت التمارين لأكثر من صفحة.',
      verifyCta: 'التحقق بالذكاء الاصطناعي',
      verifyingCta: 'جارٍ فحص التمارين في الصفحات...',
      verifiedBadge: 'تم التحقق — 50% فأكثر',
      verifiedTitle: 'تم التحقق من 50% من التمارين على الأقل!',
      verifiedDesc: (detected, required) =>
        `تم رصد ${detected} تمارين محلولة (الهدف المطلوب: ${required}). جميع التطبيقات مفتوحة الآن.`,
      unlockNowBtn: 'فتح التطبيقات والملخص',
      insufficientTitle: 'لم تصل بعد إلى 50% من التمارين',
      insufficientDesc: (detected, required, more) =>
        `تم رصد نحو ${detected} تمارين محلولة من أصل ${required} مطلوبة. تحتاج إلى ${more} تمارين إضافية — يمكنك إضافة صفحة أخرى أو العودة للمؤقت.`,
      notStudyWorkTitle: 'لم يتم رصد تمارين دراسية محلولة في الصورة',
      returnToTimerBtn: 'العودة إلى المؤقت',
      demoToggleLabel: 'وضع التجربة السريعة (Demo Quick-Verify)',
      demoModeReal: 'تحقق AI حقيقي',
      demoModeApprove: 'محاكاة القبول (50%+)',
      demoModeReject: 'محاكاة الرفض (<50%)',
      demoSampleHint: 'في وضع المحاكاة يمكنك الضغط على التحقق حتى بدون رفع صورة.',
      errorPrefix: 'تعذر التحقق من الصور:',
    },
    completion: {
      alarmTitle: 'انتهى وقت الدراسة!',
      alarmSubtitle: 'وصل المؤقت إلى 00:00:00 — أحسنت على التزامك.',
      stopRingtoneCta: 'إيقاف النغمة وفتح التطبيقات',
      ringtoneLabel: 'النغمة النشطة',
      unlockedTitle: 'تم فتح جميع التطبيقات!',
      unlockedByTimer: 'أكملت مدة جلسة الدراسة بالكامل.',
      unlockedByPhoto: 'تم التحقق من إنجاز 50% على الأقل من التمارين بالصور.',
      statStudyTime: 'مدة الدراسة',
      statExercises: 'التمارين المنجزة',
      statUnlockMethod: 'طريقة الفتح',
      methodTimer: 'انتهاء المؤقت',
      methodPhoto: 'التحقق بالصور (50%)',
      allAppsOpenTitle: 'التطبيقات متاحة الآن',
      allAppsOpenDesc: 'تم رفع قفل وقت الشاشة بنجاح.',
      startNewSessionCta: 'بدء جلسة دراسة جديدة',
    },
    settings: {
      title: 'الإعدادات',
      languageSection: 'اللغة واتجاه الواجهة',
      themeSection: 'المظهر (فاتح / داكن)',
      themeSystem: 'حسب النظام',
      themeLight: 'فاتح',
      themeDark: 'داكن',
      strictModeSection: 'قفل التركيز الصارم',
      strictModeTitle: 'الوضع الصارم (عقوبة: +5 دقائق عند مغادرة التطبيق)',
      strictModeDesc: 'يضيف تلقائيًا 5 دقائق إلى المؤقت في كل مرة تبدّل فيها التبويب أو تغادر الشاشة أثناء القفل.',
      ringtoneSection: 'نغمة انتهاء المؤقت',
      ringtoneHint: 'اضغط على أي نغمة لسماعها واختيارها',
      playingLabel: 'قيد التشغيل',
      stopPreview: 'إيقاف',
      closeBtn: 'تم',
      endActiveSession: 'إنهاء الجلسة التجريبية الحالية',
      endActiveConfirm: 'سيتم إيقاف الجلسة النشطة والعودة لإعداد جلسة جديدة.',
    },
    strictLock: {
      warningTitle: 'تم كسر التركيز! عُد إلى LockStudin لإكمال جلستك',
      warningBody: 'تم رصد محاولة مغادرة التبويب أو الخروج من ملء الشاشة أثناء القفل النشط.',
      penaltyApplied: 'عقوبة الوضع الصارم: تمت إضافة +5 دقائق إلى المؤقت!',
      resumeFocusBtn: 'عدتُ — متابعة الدراسة',
      distractionCounterLabel: 'محاولات التشتت',
      penaltyTotalLabel: (mins) => `+${mins} د عقوبة`,
      fullscreenActive: 'ملء الشاشة نشط',
      enterFullscreenBtn: 'العودة لملء الشاشة',
      strictPenaltyEnabled: 'الوضع الصارم نشط (+5 د عند المغادرة)',
      testLeaveBtn: 'اختبار تنبيه المغادرة',
      modalTitle: 'مهلاً! إلى أين أنتِ ذاهبة؟ 😅',
      modalBody: 'أنتِ في منتصف جلسة دراسة مقفلة. هل أنتِ متأكدة أنكِ تريدين الاستسلام والخروج؟',
      modalBackBtn: 'العودة للدراسة (متابعة المؤقت)',
      modalGiveUpBtn: 'نعم، أستسلم (إلغاء القفل)',
      modalHoldHint: 'اضغطي مع الاستمرار لمدة 3 ثوانٍ لإلغاء القفل',
      modalHoldingProgress: (sec) => `استمري بالضغط لمدة ${sec} ث...`,
      modalTimeRemainingLabel: 'الوقت المتبقي للجلسة',
    },
    simulator: {
      panelTitle: 'محاكي شاشة الهاتف (OS App Lock)',
      panelSubtitle: 'جرّب كيف يمنع LockStudin التطبيقات المشتتة على مستوى النظام',
      closeSimulator: 'إغلاق المحاكي',
      statusLocked: 'قفل النظام نشط',
      statusUnlocked: 'التطبيقات مفتوحة',
      previewLockOn: 'قفل التجربة نشط',
      previewLockOff: 'تفعيل قفل التجربة',
      widgetTimerLabel: 'القفل نشط · المتبقي',
      widgetReadyLabel: 'ابدأ جلسة أو فعّل قفل التجربة لاختبار الحظر',
      blockedSectionLabel: 'تطبيقات محظورة',
      allowedSectionLabel: 'أدوات الطوارئ والدراسة المفتوحة',
      blockedPopupTitle: (appName) => `تم حظر ${appName}`,
      blockedPopupBody: 'محظور بواسطة LockStudin حتى التحقق من 50% من التمارين أو انتهاء المؤقت',
      blockedPopupVerifyBtn: 'تصوير 50% تمارين',
      blockedPopupDismissBtn: 'حسناً',
      unlockedToast: (appName) => `${appName} مفتوح الآن — ابدأ جلسة أو فعّل قفل التجربة لاختبار الحظر.`,
      backHomeBtn: 'الرئيسية',
      blockedApps: {
        tiktok: 'TikTok',
        instagram: 'Instagram',
        whatsapp: 'WhatsApp',
        roblox: 'Roblox',
        youtube: 'YouTube',
        brawlstars: 'Brawl Stars',
      },
      allowedApps: {
        emergency: 'الطوارئ',
        calculator: 'الحاسبة',
        camera: 'الكاميرا',
        dictionary: 'القاموس',
      },
      emergencyApp: {
        title: 'اتصال الطوارئ والوالدين',
        subtitle: 'متاح دائمًا حتى أثناء القفل الكامل',
        mom: 'أمي',
        dad: 'أبي',
        mda: 'إسعاف 101',
        calling: (name) => `جارٍ الاتصال بـ ${name}...`,
        endCall: 'إنهاء',
      },
      cameraApp: {
        title: 'كاميرا التحقق من التمارين',
        activeHint: 'الكاميرا مفتوحة لتصوير صفحات الدفتر للفتح المبكر (50%).',
        idleHint: 'أثناء الجلسة النشطة تبقى الكاميرا متاحة لتصوير التمارين.',
        openVerifyBtn: 'فتح تحقق التمارين',
        startStudyHint: 'ابدأ جلسة دراسة لتصوير التمارين والتحقق منها.',
      },
      dictionaryApp: {
        title: 'قاموس الدراسة',
        searchPlaceholder: 'ابحث عن مصطلح دراسي...',
        noResults: 'لم يتم العثور على نتائج مطابقة.',
      },
    },
    ringtones: {
      radar: { name: 'رادار (Radar)', desc: 'نغمة تنبيه واضحة وكلاسيكية' },
      reflection: { name: 'انعكاس (Reflection)', desc: 'نغمة ماريمبا عصرية لطيفة' },
      chimes: { name: 'أجراس (Chimes)', desc: 'رنين أجراس هادئ ونقي' },
      beacon: { name: 'منارة (Beacon)', desc: 'نبض إيقاعي مركز' },
      apex: { name: 'قمة (Apex)', desc: 'نغمات سريعة ومنشطة' },
      silk: { name: 'حرير (Silk)', desc: 'تآلفات ناعمة لنهاية هادئة' },
    },
    lockedApps: {
      tiktok: 'TikTok',
      instagram: 'Instagram',
      youtube: 'YouTube',
      brawlstars: 'Brawl Stars',
      roblox: 'Roblox',
      snapchat: 'Snapchat',
      discord: 'Discord',
      x: 'X',
    },
    allowedApps: {
      phone: { name: 'الهاتف والطوارئ', shortDesc: 'الوالدان والطوارئ' },
      whatsapp: { name: 'واتساب', shortDesc: 'رسائل العائلة والدراسة' },
      calculator: { name: 'الآلة الحاسبة', shortDesc: 'الحسابات والمعادلات' },
      clock: { name: 'الساعة', shortDesc: 'الوقت الحالي والمنبه' },
      ai_tools: { name: 'Gemini وChatGPT', shortDesc: 'مساعدة دراسية فورية' },
    },
    allowedModals: {
      permittedBanner: 'هذا التطبيق مسموح به ومفتوح دائمًا أثناء وضع الدراسة',
      close: 'إغلاق',
      phone: {
        title: 'الهاتف والطوارئ',
        parentsSection: 'اتصال سريع بالوالدين',
        emergencySection: 'أرقام الطوارئ',
        mom: 'أمي',
        dad: 'أبي',
        police: 'الشرطة (100)',
        ambulance: 'الإسعاف (101)',
        fire: 'الإطفاء (102)',
        calling: (name) => `جارٍ الاتصال بـ ${name}...`,
        endCall: 'إنهاء المكالمة',
      },
      whatsapp: {
        title: 'واتساب — وضع العائلة والدراسة',
        modeNotice: 'تبقى محادثات العائلة ومجموعات الدراسة مفتوحة للمساعدة في الواجبات.',
        momChat: 'أمي',
        momMsg: 'بالتوفيق في الدراسة! أخبرني عندما تنتهي من التمارين',
        studyGroup: 'مجموعة الرياضيات',
        studyGroupMsg: 'هل حل أحدكم السؤال رقم 4 في صفحة 112؟',
        inputPlaceholder: 'اكتب رسالة قصيرة...',
        send: 'إرسال',
      },
      calculator: {
        title: 'الآلة الحاسبة الدراسية',
        clear: 'مسح',
        error: 'خطأ',
      },
      clock: {
        title: 'الساعة',
        localTime: 'الوقت المحلي',
        focusRemaining: 'المتبقي من الجلسة',
        selectedAlarm: 'نغمة الانتهاء المختارة',
      },
      aiTools: {
        title: 'أدوات الدراسة — Gemini وChatGPT',
        subtitle: 'أدوات الذكاء الاصطناعي متاحة أثناء الدراسة للشرح والتلميحات ومراجعة خطوات الحل.',
        geminiDesc: 'متاح لشرح المفاهيم والتلخيص وحل الاستفسارات.',
        chatgptDesc: 'متاح لمراجعة خطوات الحل والاستعداد للامتحانات.',
        formulasTitle: 'ملخص قوانين سريع',
        quadraticLabel: 'القانون التربيعي',
        pythagorasLabel: 'نظرية فيثاغورس',
        slopeLabel: 'ميل المستقيم',
        activeBadge: 'مسموح أثناء الدراسة',
      },
    },
  },

  en: {
    dir: 'ltr',
    langName: 'English',
    appName: 'LockStudin',
    header: {
      settingsAria: 'Settings',
      soundAria: 'Select alarm ringtone',
      backAria: 'Back',
      simulatorToggleFull: 'Simulator Mode (Test OS App Lock)',
      simulatorToggleShort: 'OS Simulator',
    },
    welcome: {
      headline: 'Study with real focus, free from phone distractions',
      subheadline:
        'Lock social media and games for your chosen study session — unlock when the alarm rings or after submitting photo proof of at least 50% of your planned exercises.',
      startStudying: 'Start Studying',
      howItWorksTitle: 'How it works',
      step1Title: 'Set duration & exercise goal',
      step1Desc: 'Pick exact hours, minutes, and seconds and enter how many exercises you plan to finish.',
      step2Title: 'Lock distracting apps',
      step2Desc: 'Social media and games stay locked while emergency contacts and study tools stay open.',
      step3Title: 'Unlock by timer or 50% photo proof',
      step3Desc: 'Wait for your custom alarm ringtone or photograph completed notebook pages to unlock early.',
      alwaysOpenTitle: 'Always open while studying',
      alwaysOpenDesc: 'Phone & Emergency, WhatsApp, Calculator, Clock, and Gemini / ChatGPT.',
      alarmPreviewLabel: 'Selected alarm tone',
    },
    setup: {
      title: 'Set up your study session',
      subtitle: 'Choose your study timer and exercise target to lock distracting apps.',
      step1Label: 'Step 1',
      step1Title: 'Choose study duration',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      quickPresets: 'Quick presets',
      presetDemo: '15s (Test)',
      presetShort: '10m',
      presetPomodoro: '25m',
      presetExam: '45m',
      alarmToneLabel: 'Timer alarm ringtone',
      changeTone: 'Change tone',
      step2Label: 'Step 2',
      step2Title: 'How many exercises do you plan to do?',
      exercisePlaceholder: 'e.g., 10',
      exerciseUnit: 'exercises',
      earlyUnlockHelper: (required, total) =>
        `Solve at least ${required} of ${total} exercises (50%) to unlock early`,
      enterPositiveGoal: 'Enter an exercise count (1 or more) to calculate your 50% unlock goal.',
      step3Label: 'Step 3',
      lockAppsCta: 'Lock Apps',
      validationDuration: 'Set a study duration greater than 0 seconds',
      validationGoal: 'Enter at least 1 planned exercise',
      backToWelcome: 'Back to welcome',
    },
    focus: {
      activeTitle: 'Focus mode active',
      remainingLabel: 'Time remaining until auto-unlock',
      elapsedLabel: 'Elapsed',
      alarmSetTo: 'Alarm tone',
      progressTitle: 'Exercise progress',
      requiredMilestone: (required, total) =>
        `${required} of ${total} exercises required for early unlock`,
      completedSoFar: (done, total) => `${done} of ${total} marked`,
      remainingToMilestone: (left) => `${left} more exercises to reach 50% early unlock`,
      milestoneReadyToVerify: '50% reached! Photograph your notebook pages to unlock early.',
      photoUnlockCta: 'Photograph Exercises to Unlock (50%)',
      photoUnlockSub: (required) => `Requires verification of at least ${required} solved exercises`,
      lockedAppsTitle: 'Locked screen-time apps',
      lockedAppsSubtitle: 'Unlocks when timer rings or 50% verified',
      allowedAppsTitle: 'Always unlocked — study & emergency',
      allowedAppsSubtitle: 'Accessible throughout your session',
      lockedBadge: 'Locked',
      allowedBadge: 'Open',
      lockedOverlayTitle: (appName) => `${appName} is currently locked`,
      lockedOverlayBody: (timeLeft, required) =>
        `Screen-time apps are paused to protect your focus. They unlock automatically in ${timeLeft}, or earlier once at least ${required} completed exercises are verified by photo.`,
      lockedOverlayPhotoBtn: 'Photograph exercises',
      lockedOverlayBackBtn: 'Back to studying',
    },
    verify: {
      modalTitle: 'Notebook photo verification',
      modalSubtitle: (required, total) =>
        `Upload one or more pages showing at least ${required} solved exercises (50% of ${total}).`,
      addFromGallery: 'Upload photos',
      takePhoto: 'Take photo',
      pageLabel: (i) => `Page ${i}`,
      removePageAria: 'Remove page',
      addAnotherPage: 'Add another page',
      emptyDropTitle: 'Add notebook or worksheet photos',
      emptyDropSubtitle: 'You can attach multiple pages in one check if your solutions span more than one page.',
      verifyCta: 'Verify exercises with AI',
      verifyingCta: 'Inspecting notebook pages...',
      verifiedBadge: 'Verified — 50%+ complete',
      verifiedTitle: 'At least 50% of exercises verified!',
      verifiedDesc: (detected, required) =>
        `Detected ${detected} solved exercises (target: ${required}). All screen-time apps are unlocked.`,
      unlockNowBtn: 'Unlock apps & view summary',
      insufficientTitle: 'Not quite at 50% yet',
      insufficientDesc: (detected, required, more) =>
        `Detected around ${detected} solved exercises out of ${required} needed. Add ${more} more — you can upload another page or return to your running timer.`,
      notStudyWorkTitle: 'No completed study exercises detected',
      returnToTimerBtn: 'Return to timer',
      demoToggleLabel: 'Demo Quick-Verify mode',
      demoModeReal: 'Real AI check',
      demoModeApprove: 'Demo: Approve (50%+)',
      demoModeReject: 'Demo: Reject (<50%)',
      demoSampleHint: 'In Demo mode you can tap Verify even without uploading an image.',
      errorPrefix: 'Verification error:',
    },
    completion: {
      alarmTitle: 'Study timer complete!',
      alarmSubtitle: 'Countdown reached 00:00:00 — great job staying focused.',
      stopRingtoneCta: 'Stop Ringtone & Unlock Apps',
      ringtoneLabel: 'Playing tone',
      unlockedTitle: 'All apps are unlocked!',
      unlockedByTimer: 'You completed your full scheduled study timer.',
      unlockedByPhoto: 'At least 50% of your planned exercises were verified by photo.',
      statStudyTime: 'Study time',
      statExercises: 'Exercises completed',
      statUnlockMethod: 'Unlock method',
      methodTimer: 'Timer completed',
      methodPhoto: '50% photo proof',
      allAppsOpenTitle: 'Apps ready to use',
      allAppsOpenDesc: 'Screen-time lock has been lifted.',
      startNewSessionCta: 'Start New Session',
    },
    settings: {
      title: 'Settings',
      languageSection: 'Language & layout direction',
      themeSection: 'Appearance (Light / Dark)',
      themeSystem: 'System',
      themeLight: 'Light',
      themeDark: 'Dark',
      strictModeSection: 'Strict focus enforcement',
      strictModeTitle: 'Strict Mode (Penalty: +5 min if you leave)',
      strictModeDesc: 'Automatically adds +5 minutes to your timer whenever you switch tabs or leave LockStudin during an active lock.',
      ringtoneSection: 'Timer alarm ringtone',
      ringtoneHint: 'Tap a ringtone to preview and select it',
      playingLabel: 'Playing',
      stopPreview: 'Stop',
      closeBtn: 'Done',
      endActiveSession: 'Cancel prototype session',
      endActiveConfirm: 'Stops the current session and returns to setup.',
    },
    strictLock: {
      warningTitle: 'Focus Broken! Return to LockStudin to complete your session',
      warningBody: 'A tab switch, app switch, or window blur was detected while your study lock is active.',
      penaltyApplied: 'Strict Mode Penalty: +5 minutes added to your timer!',
      resumeFocusBtn: "I'm Back — Resume Focus",
      distractionCounterLabel: 'Distraction Attempts',
      penaltyTotalLabel: (mins) => `+${mins}m penalty`,
      fullscreenActive: 'Fullscreen active',
      enterFullscreenBtn: 'Re-enter Fullscreen',
      strictPenaltyEnabled: 'Strict Mode ON (+5m leave penalty)',
      testLeaveBtn: 'Test Leave Alert',
      modalTitle: 'Hey! Where are you going? 😅',
      modalBody: "You're in the middle of a locked study session. Are you sure you want to quit?",
      modalBackBtn: 'Back to Studying',
      modalGiveUpBtn: 'Yes, I give up (Cancel Lock)',
      modalHoldHint: 'Press and hold for 3 seconds to cancel your focus lock',
      modalHoldingProgress: (sec) => `Keep holding (${sec}s)...`,
      modalTimeRemainingLabel: 'Time remaining',
    },
    simulator: {
      panelTitle: 'Phone Home-Screen Simulator',
      panelSubtitle: 'Test realistic OS-level app blocking while studying',
      closeSimulator: 'Close simulator',
      statusLocked: 'OS Lock Active',
      statusUnlocked: 'Apps Unlocked',
      previewLockOn: 'Preview Lock ON',
      previewLockOff: 'Preview Lock',
      widgetTimerLabel: 'Lock Active · Remaining',
      widgetReadyLabel: 'Start a session or toggle Preview Lock to test blocking',
      blockedSectionLabel: 'Blocked apps',
      allowedSectionLabel: 'Allowed emergency & study tools',
      blockedPopupTitle: (appName) => `${appName} Blocked`,
      blockedPopupBody: 'Blocked by LockStudin until 50% exercises verified or timer ends',
      blockedPopupVerifyBtn: 'Verify 50% Exercises',
      blockedPopupDismissBtn: 'OK',
      unlockedToast: (appName) => `${appName} is currently open — start a session or tap Preview Lock to test blocking.`,
      backHomeBtn: 'Home',
      blockedApps: {
        tiktok: 'TikTok',
        instagram: 'Instagram',
        whatsapp: 'WhatsApp',
        roblox: 'Roblox',
        youtube: 'YouTube',
        brawlstars: 'Brawl Stars',
      },
      allowedApps: {
        emergency: 'Emergency',
        calculator: 'Calculator',
        camera: 'Camera',
        dictionary: 'Dictionary',
      },
      emergencyApp: {
        title: 'Emergency Dialer',
        subtitle: 'Always reachable even under full OS lock',
        mom: 'Mom',
        dad: 'Dad',
        mda: '101 MDA',
        calling: (name) => `Calling ${name}...`,
        endCall: 'End call',
      },
      cameraApp: {
        title: 'Homework Verification Camera',
        activeHint: 'Camera stays open so you can photograph completed exercises (50%) to unlock early.',
        idleHint: 'During an active session, the verification camera remains unlocked.',
        openVerifyBtn: 'Open Exercise Verification',
        startStudyHint: 'Start a study session to photograph and verify your exercises.',
      },
      dictionaryApp: {
        title: 'Study Dictionary',
        searchPlaceholder: 'Search Hebrew or English term...',
        noResults: 'No matching study terms found.',
      },
    },
    ringtones: {
      radar: { name: 'Radar', desc: 'Crisp classic iPhone-style alert pulse' },
      reflection: { name: 'Reflection', desc: 'Warm modern crystalline marimba' },
      chimes: { name: 'Chimes', desc: 'Calm shimmering harmonic bells' },
      beacon: { name: 'Beacon', desc: 'Clean rhythmic focus signal' },
      apex: { name: 'Apex', desc: 'Bright staccato electronic chime' },
      silk: { name: 'Silk', desc: 'Soft floating harmonic chord waves' },
    },
    lockedApps: {
      tiktok: 'TikTok',
      instagram: 'Instagram',
      youtube: 'YouTube',
      brawlstars: 'Brawl Stars',
      roblox: 'Roblox',
      snapchat: 'Snapchat',
      discord: 'Discord',
      x: 'X',
    },
    allowedApps: {
      phone: { name: 'Phone & Emergency', shortDesc: 'Parents & emergency' },
      whatsapp: { name: 'WhatsApp', shortDesc: 'Family & study chats' },
      calculator: { name: 'Calculator', shortDesc: 'Working mini calculator' },
      clock: { name: 'Clock', shortDesc: 'Local time & alarm' },
      ai_tools: { name: 'Gemini & ChatGPT', shortDesc: 'Study hints & formulas' },
    },
    allowedModals: {
      permittedBanner: 'This app is always allowed during LockStudin focus sessions',
      close: 'Close',
      phone: {
        title: 'Phone & Emergency',
        parentsSection: 'Quick dial parents',
        emergencySection: 'Emergency services (Israel)',
        mom: 'Mom',
        dad: 'Dad',
        police: 'Police (100)',
        ambulance: 'Magen David Adom (101)',
        fire: 'Fire & Rescue (102)',
        calling: (name) => `Calling ${name}...`,
        endCall: 'End call',
      },
      whatsapp: {
        title: 'WhatsApp — Study & Family Access',
        modeNotice: 'Family check-ins and homework study groups remain open while distracting apps are locked.',
        momChat: 'Mom',
        momMsg: 'Good luck with math! Text me once you finish your exercises.',
        studyGroup: 'Math Prep Group',
        studyGroupMsg: 'Did anyone solve question 4 on page 112 yet?',
        inputPlaceholder: 'Type a quick message...',
        send: 'Send',
      },
      calculator: {
        title: 'Study Calculator',
        clear: 'Clear',
        error: 'Error',
      },
      clock: {
        title: 'Clock',
        localTime: 'Local time',
        focusRemaining: 'Focus session remaining',
        selectedAlarm: 'Active alarm ringtone',
      },
      aiTools: {
        title: 'Study Helpers — Gemini & ChatGPT',
        subtitle: 'AI study assistants remain unlocked for step-by-step hints, explanations, and exam prep.',
        geminiDesc: 'Open for concept explanations, summaries, and practice hints.',
        chatgptDesc: 'Open for checking solution steps and exam review.',
        formulasTitle: 'Quick Math Reference',
        quadraticLabel: 'Quadratic formula',
        pythagorasLabel: 'Pythagorean theorem',
        slopeLabel: 'Line slope',
        activeBadge: 'Allowed in focus mode',
      },
    },
  },
};

export function formatHMS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}
