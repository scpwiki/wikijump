const defaults = {
  fallbackLocale: "en",
  translateKeys: {
    // Error
    "error": {},
    "close": {},

    // Footer
    "footer-powered-by": {},
    "terms-conditions": {},
    "privacy": {},
    "docs": {},
    "security": {},
    "footer-license-unless": {},

    // Login status
    "login": {},
    "logout": {},
    "logout.toast": {},
    "create-account": {},
    "my-account": {},
    "dashboard": {},
    "profile": {},
    "notifications": {},
    "messages": {},
    "help": {},
    "settings": {},
    "or": {},

    // Spinny
    "spinny-label.active": {},
    "spinny-label.error": {},
    "spinny-label.success": {},
    "spinny-label.warning": {},
    "message-loading": {},

    // Form fields
    "field-required": {},
    "hold-to-show-password": {}
  },
  translateStripKeys: ["footer-license-unless"],
  page: {
    history: {
      revisionNumber: -1,
      limit: 20
    }
  }
}

export default defaults
