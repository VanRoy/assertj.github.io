;(function () {
  'use strict'

  var THEMES = ['light', 'dark', 'yellow']
  var root = document.documentElement
  var BAR_COLORS = { yellow: '#e3c56e', light: '#ffffff', dark: '#1b1f23' }

  function applyTheme (theme) {
    root.setAttribute('data-theme', theme)
    root.classList.toggle('dark-theme', theme === 'dark')
    root.classList.toggle('yellow-theme', theme === 'yellow')
    // Pagefind only switches to its dark palette with this attribute
    if (theme === 'dark') root.setAttribute('data-pf-theme', 'dark')
    else root.removeAttribute('data-pf-theme')
    var meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.content = BAR_COLORS[theme]
  }

  var inputs = document.querySelectorAll('.theme-switcher input[name="theme"]')
  Array.prototype.forEach.call(inputs, function (input) {
    input.checked = input.value === (root.getAttribute('data-theme') || 'yellow')
    input.addEventListener('change', function () {
      if (!this.checked || THEMES.indexOf(this.value) < 0) return
      applyTheme(this.value)
      try {
        window.localStorage && window.localStorage.setItem('theme', this.value)
      } catch (e) {}
    })
  })
})()
