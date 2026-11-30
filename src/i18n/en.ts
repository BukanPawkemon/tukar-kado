export const en = {
  language: {
    flag: '🇺🇸',
    name: 'English',
    id: 'Indonesian',
    switcherLabel: 'Language',
  },
  errors: {
    needMoreParticipants: 'Add at least 2 participants to draw',
    invalidPairs:
      'No valid combination fits the current rules. Check the rules and try again.',
    multipleMustRules:
      '{{name}} has more than one "must" rule. Only one is allowed.',
    conflictingRules:
      'Two rules contradict each other: {{name}} must give to {{target}}, but {{target}} is also excluded from {{name}}. One of them has to go.',
    duplicateMustTarget:
      '{{giverA}} and {{giverB}} both must give to {{target}}, but only one of them can. Remove one of the two rules.',
    noValidReceiverFor:
      "The rules are too strict. {{name}} has nobody left they're allowed to give to.",
    noValidGiverFor:
      'Nobody is allowed to give to {{name}} under the current rules.',
    emptyName: 'Empty name',
    duplicateName: 'Duplicate name: {{name}}',
    invalidRuleFormat: 'Invalid rule format: {{rule}}',
    unknownParticipant: 'Unknown participant in rule: {{name}}',
    noValidReceivers: 'No valid receivers left for this participant',
    line: 'Line {{number}}',
  },
  home: {
    guideLink: 'Secret Santa guide and FAQ',
    vanity:
      'Based on <a href="https://github.com/arcanis/secretsanta" target="_blank" rel="noopener noreferrer" class="underline hover:text-gray-600">Secret Santa</a> by Maël Nison',
    viewSource: 'View source',
    reportIssue: 'Report an issue',
    changelog: 'Changelog',
    sponsor: 'Support on Trakteer',
    title: 'Secret Santa',
    intro:
      'Planning a gift exchange? Draw names and give everyone a private link that shows who they’re buying a gift for.',
    steps: [
      '<strong>Add your group.</strong> Enter names one by one or import an Excel file. You can set rules to keep couples or family members from drawing each other.',
      '<strong>Draw names.</strong> With one click, everyone gets a unique link with their match and any gift hints or event details you added.',
      '<strong>Share the links.</strong> Copy a link, send it over WhatsApp, show a QR code, or hand out printed slips.',
    ],
    privacy:
      'It’s free and open source. Your participant list stays in your browser, and you don’t need an account or email address.',
  },
  pairing: {
    title: 'Your Secret Santa Assignment',
    explainer:
      "This link is just for you. No one else can see who you're giving a gift to, and nothing about you was collected to show you this. Everything happens right here in your browser.",
    greeting: 'Hi, <name/>!',
    tapToOpen: 'Tap to open your gift',
    assignment: "Welcome, <name/>! You're buying a gift for:",
    error:
      'This link is incomplete, usually because a chat app cut it off. Ask whoever set up the draw to resend it.',
    startYourOwn: 'Start your own Secret Santa!',
    address: 'Address',
    phone: 'WhatsApp Number',
    notes: 'Notes',
    wishlistLink: 'See their wishlist',
    eventInfoTitle: 'Event Info',
    rulesReminder: '{{instructions}}', // custom instructions
  },
  participants: {
    title: 'Participants',
    generationWarning:
      "If the participant list or settings change, you'll need to draw again. Links you've already sent won't update automatically.",
    addPerson: 'Add Person',
    tryExample: 'Load an Example',
    clearAll: 'Clear All Participants',
    clearAllConfirm: "Remove everyone? This can't be undone.",
    uploadSpreadsheet: 'Upload Excel',
    downloadXlsxTemplate: 'Download Excel template',
    generatePairs: 'Draw Names & Create Links',
    enterName: 'Type a name, press Enter',
    editRules: 'Edit rules',
    removeParticipant: 'Remove participant',
    removeConfirm: 'Remove {{name}} from the participant list?',
    removeConfirmWithLinks:
      "Remove {{name}}? The pairings you already drew will be cleared too, and you'll need to draw again.",
    rulesCount_one: '{{count}} rule',
    rulesCount_other: '{{count}} rules',
    formView: 'Form',
    textView: 'Text',
    formViewHelp:
      'Add participants one at a time. Click the gear icon to set gift hints, address, or pairing rules.',
    textViewHelp:
      'Write everyone at once, one per line. You can include gift hints, rules, and groups right in the text.',
    textViewPlaceholder: 'Bob\nCarol (likes coffee) #Family\nAlice =Bob !Carol',
    textViewLabel: 'Participant list (text format)',
    textFormatHelp: 'See how the text format works',
    textFormatModalTitle: 'How to Write the Participant List',
    textFormatRules: [
      'One participant per line: <code>Bob</code>',
      'Add a gift hint in parentheses: <code>Bob (likes coffee)</code>',
      'Use <code>=</code> to force a pairing: <code>Bob =Carol</code>',
      'Use <code>!</code> to prevent a pairing: <code>Bob !Carol</code>',
      'Use <code>#</code> for a group — members never draw each other: <code>Bob #Family</code>',
    ],
    textFormatExample:
      'You can combine them all on one line: <code>Bob (likes coffee) =Carol !Alice #Family</code>',
  },
  rules: {
    title: 'Rules for {{name}}',
    hintLabel: 'Gift Hints',
    hintPlaceholder: 'Coffee, size M, allergic to nuts (optional)',
    addressLabel: 'Address',
    addressPlaceholder: 'Only needed if the gift is mailed (optional)',
    phoneLabel: 'WhatsApp Number',
    phonePlaceholder: '+62 812... (optional)',
    notesLabel: 'Notes',
    notesPlaceholder: 'Additional notes (optional)',
    wishlistLabel: 'Wishlist Link',
    wishlistPlaceholder: 'Wishlist URL (optional)',
    groupLabel: 'Avoid Same Group',
    groupPlaceholder:
      'e.g. "Smith Family". People in the same group won\'t be matched with each other.',
    addMustRule: 'Force a Pairing',
    addMustNotRule: 'Prevent a Pairing',
    mustBePairedWith: '{{name}} must get',
    mustNotBePairedWith: "{{name}} can't get",
    selectParticipant: 'Select a participant',
    removeRule: 'Remove rule',
    cancel: 'Cancel',
    saveRules: 'Save Rules',
  },
  links: {
    title: "Everyone's Links",
    warningParticipantsChanged:
      'Participants or rules changed since these links were made. Draw again so they match.',
    resetAssignments: 'Draw Again',
    shareInstructions:
      'Send each person the one with their name on it. A link only ever shows one match, so nothing leaks.',
    selfSpoilWarning:
      "Don't open your own link. Opening it reveals who you're giving a gift to. Copy each link and send it without opening it first.",
    exportCSV: 'Export as CSV',
    copySecretLink: 'Copy Link',
    linkCopied: 'Copied',
    for: 'for',
    whatsappMessage:
      "Hi {{name}}, here's your Secret Santa link. Open it to see who you're buying for:\n{{link}}\n\nOnly you can see it, so don't share it with anyone else.",
    sendWhatsApp: 'Send on WhatsApp',
    copyAll: 'Copy All Messages',
    copyAllCopied: 'All messages copied',
    printSlips: 'Print Slips',
    showQr: 'QR Code',
    qrModalTitle: 'QR Code for {{name}}',
    close: 'Close',
    markSent: 'Mark as sent',
    sentLabel: 'Sent',
    printSlipInstructions:
      'Scan this QR code or visit the link to see your Secret Santa match',
    printSlipFallback: "Can't scan? Visit:",
  },
  settings: {
    title: 'Settings (optional)',
    optionalHelp:
      'You can draw names without filling this in. Use these settings to share the event name, date, gift deadline, budget, or a note with participants. You can also choose a theme for their pages.',
    eventName: 'Event Name',
    eventNamePlaceholder: 'e.g. Office Gift Exchange 2026',
    eventDate: 'Event Date',
    exchangeDeadline: 'Exchange Deadline',
    budgetRange: 'Budget Range',
    budgetMinPlaceholder: 'Min',
    budgetMaxPlaceholder: 'Max',
    themeLabel: 'Theme',
    themeChristmas: 'Christmas',
    themeParty: 'Party',
    themeNewYear: 'New Year',
    instructions: 'Note for Participants',
    instructionsPlaceholder:
      'e.g. Wrap it, bring it to the office party on the 20th',
    instructionsHelp:
      "This shows up on everyone's page. Keep it short so the link doesn't get too long.",
    backupTitle: 'Backup & Restore',
    backupHelp:
      'Your event only lives in this browser. Save a backup file so you can resend links if you clear your browser data.',
    exportEvent: 'Save Event File',
    importEvent: 'Open Event File',
    importConfirm:
      'This replaces your current participants, pairings, and settings. Continue?',
    importError:
      "Couldn't read that file. It doesn't look like a Secret Santa event backup.",
  },
  import: {
    title: 'Import Participants',
    loading: 'Reading file...',
    errorReadingFile:
      "Couldn't read that file. Make sure it's .xlsx or .csv and has a header row at the top.",
    errorEmptyFile: "This file doesn't have any rows.",
    mappingTitle: 'Edit column mapping',
    selectNameColumn: 'Choose which column contains participant names to continue.',
    templateHelpTitle: 'How to fill in the template',
    templateRequired: 'Enter one participant per row on the first sheet. Only Name is required.',
    templateGroup: 'In the optional Group column, enter the exact same label (such as Smith Family) for people who should never draw each other. Add individual Must Draw and Must Not Draw rules in the app after importing.',
    blankHeader: '(blank)',
    fieldIgnore: "Don't import",
    fieldName: 'Name',
    fieldAddress: 'Address',
    fieldPhone: 'Phone',
    fieldHint: 'Gift Hint',
    fieldNotes: 'Notes',
    fieldWishlistUrl: 'Wishlist URL',
    fieldGroupId: 'Avoid Same Group',
    previewTitle: 'Check Before Importing',
    rowNumber: 'Row {{number}}',
    previewGroup: 'Avoid same group · {{group}}',
    morePreviewRows: 'Show {{count}} more',
    largeFileWarning:
      "That's {{count}} rows — generating pairings for a group this size may take a moment.",
    summary:
      '{{valid}} ready to import, {{errors}} with errors (skipped), {{blank}} blank rows skipped',
    confirmButton: 'Import {{count}} Participants',
    errorMissingName: 'Missing name',
    errorDuplicateName: 'Duplicate name',
    warningNumericPhone:
      "This phone number was stored as a number in the spreadsheet — double check a leading zero wasn't lost",
  },
  seo: {
    homeTitle: 'Free Secret Santa Generator | No Sign-Up',
    homeDescription:
      'Draw Secret Santa names for free, with no sign-up. Import participants from Excel, set exclusions, and send everyone a private assignment link.',
    socialImageAlt: 'Secret Santa Generator card with an illustration of cats and presents, captioned Draw names and share private links.',
    guideTitle: 'How to Run a Secret Santa Online, Step by Step',
    guideDescription:
      'Set up a Secret Santa in a couple of minutes: add names, set exclusions, import from a spreadsheet, and share private links via WhatsApp.',
  },
  guide: {
    // Tutorial steps and FAQ content live in src/content/{lang}/guide.md
    // and faq.md, not here — editing them is editing a markdown file, not
    // a TypeScript object. Only short UI labels stay in this namespace.
    backToHome: 'Back to Home',
    faqTitle: 'Frequently Asked Questions',
    ctaText: 'Ready to run your own?',
    ctaButton: 'Start Now',
  },
}
