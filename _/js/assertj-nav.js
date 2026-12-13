;(function () {
  'use strict'

  // Collapse button at the bottom of the sidebar; the collapsed state is applied before paint by head-meta.hbs
  var root = document.documentElement
  var container = document.querySelector('.nav-container')
  var collapseToggle = container && container.querySelector('.nav-collapse-toggle')
  var railToggle = container && container.querySelector('.nav-rail-toggle')
  if (!collapseToggle) return

  function sync () {
    var collapsed = root.classList.contains('nav-collapsed')
    var label = collapsed ? 'Expand navigation' : 'Collapse navigation'
    collapseToggle.setAttribute('aria-expanded', String(!collapsed))
    collapseToggle.setAttribute('aria-label', label)
    collapseToggle.title = label
  }

  function closeFlyout () {
    if (!container.classList.contains('is-flyout')) return
    container.classList.remove('is-flyout')
    railToggle.setAttribute('aria-expanded', 'false')
  }

  collapseToggle.addEventListener('click', function () {
    closeFlyout()
    root.classList.add('nav-animate')
    var collapsed = root.classList.toggle('nav-collapsed')
    try {
      window.localStorage && window.localStorage.setItem('sidebar', collapsed ? 'collapsed' : 'expanded')
    } catch (e) {}
    sync()
  })

  // in the collapsed rail, the menu button shows the navigation as a flyout over the content
  if (railToggle) {
    railToggle.addEventListener('click', function (e) {
      e.stopPropagation()
      var open = container.classList.toggle('is-flyout')
      railToggle.setAttribute('aria-expanded', String(open))
    })
    document.addEventListener('click', function (e) {
      if (!container.contains(e.target)) closeFlyout()
    })
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeFlyout()
    })
  }

  sync()
})()
